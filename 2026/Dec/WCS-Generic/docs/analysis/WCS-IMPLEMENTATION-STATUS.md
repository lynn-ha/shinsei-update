# WCS-FUNC-001～008 Vue実装状況分析

- 作成日: 2026-12-14
- 対象: 既存Vueソースと機能一覧・WCS-FUNC-001～008ドラフト
- 調査範囲: Vueソースの静的読取。アプリケーション実行、Flask等のバックエンド調査は未実施。
- 要求原典: [function_list.md](../requirements/function_list.md)

## 判定方法

- **Implemented in Vue**: Vue側で対象機能の主要な画面・操作が確認できる状態。API実行結果やバックエンドを含む動作保証ではない。
- **Partially implemented in Vue**: 一部の画面・操作・API要求はあるが、要求の一部が見つからないか、完了をVueだけで確認できない状態。
- **Not found in Vue**: 調査したVue画面・コンポーネント・APIサービスに対象機能が見つからない状態。バックエンドに存在しないことを意味しない。
- **Cannot determine**: Vueソースだけでは確認できない事項。各機能のバックエンド依存事項に記載する。

本書の「既存実装」はソース上で観察できた事実であり、未承認ドラフトの記述を確定要件とは扱わない。AI提案や新たな業務ルールは追加していない。

## 共通構成・API依存

- 管理画面レイアウトは [WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L3) にあり、マップ、異常情報、RMS/WCS制御、各個操作の各コンポーネントを配置している。
- API要求は [manageApi.ts](../../frontend/src/services/manageApi.ts#L1) のFetch共通処理と関数に集約されている。ベースURLは環境変数から取得し、HTTPエラーおよびレスポンスの `success === false` をエラーとして扱い、`data` を返す。
- VueがAPI要求を行うことは確認できるが、Flask側のエンドポイント存在、認証、レスポンス形式、業務処理、設備への指令結果は **Cannot determine**。

## WCS-FUNC-001 RMS/RCS制御パネル

- **分類:** Partially implemented in Vue
- **既存Vue実装:** RMS状態表示とRMS開始／停止操作がある。
- **関連ソース:** [RmsWcsControl.vue](../../frontend/src/components/control/RmsWcsControl.vue#L49)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L82)、[WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L5)
- **現在のUI動作:** 初回表示時にRMS状態とWCS状態を取得する。RMS表示は `job_status` と `system_status` がともに `RUNNING` の場合のみ運転中相当、それ以外は停止中相当の色で表示する。RMS操作後に状態を再取得する。取得エラーは画面に表示し、再取得操作を提供する。WCS状態は取得して保持・ログ出力するが、状態表示には使用していない。
- **API依存:** `GET /rms_status`、`POST /rms_start_stop`、`GET /get_wcs_state`。実際のパスは共通ベースURLとの組合せに依存する。
- **仕様との差・未記載動作:**
  - 機能一覧はRMS/RCSのランプ状態表示を記載するが、VueのサービスにはRMS状態取得しか見つからない。RCSを別状態として表示している根拠はない。
  - WCS-FUNC-001ドラフトにある定期ポーリング、周期設定、リトライ、タイムアウト、異常記録、起動・停止処理中／タイムアウト状態はVueソース上で確認できない。Vueは初回表示時とRMS操作後に状態取得する。
  - ドラフトはメーカー固有状態表示を記載するが、Vue表示は二値の色・ラベルに集約される。
- **不足機能・未確認事項:** RCS状態表示、ドラフト記載の監視・指令中状態はVue上で未確認。RMS/RCS APIの動作、状態コードの意味、指令受付と実機状態変化の関係はCannot determine。
- **未決事項:** RMSとRCSの状態表示の区別、監視周期・リトライ等のドラフト要求を採用するか、二値表示でよいか。これらの一部は元の機能一覧には記載されていない。

## WCS-FUNC-002 WCS制御パネル

- **分類:** Partially implemented in Vue
- **既存Vue実装:** 自動／各個モード切替と、自動モードの起動準備・起動ボタンの画面状態がある。
- **関連ソース:** [RmsWcsControl.vue](../../frontend/src/components/control/RmsWcsControl.vue#L15)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L100)、[WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L5)
- **現在のUI動作:** モード切替要求が成功するとローカル状態を更新する。自動モードではローカルの段階に応じて起動準備、起動、運転中表示へ進む。各個モードのWCS停止ボタンは無効化されている。エラー時はメッセージを表示する。
- **API依存:** `GET /get_wcs_state`、`PUT /wcs_set_mode`、`POST /wcs_auto_prepare`、`POST /wcs_auto_start`。
- **仕様との差・未記載動作:**
  - WCS状態取得結果はログ出力にとどまり、画面のモードや起動段階に反映されない。画面段階はローカル状態で管理される。
  - WCS-FUNC-002ドラフトに記載された異常時の全操作停止、エラーコード表示、ログ記録、ポップアップ通知はVue側で確認できない。現状はこのコンポーネント内のエラーメッセージと再取得UIが中心。
  - 各個モード時に表示される「WCS停止」ボタンは無効であり、停止操作は実行できない。
- **不足機能・未確認事項:** バックエンドの現在状態との同期、異常時の全体停止・ログ記録はVue上で未確認。各APIが状態遷移を完了させるかはCannot determine。
- **未決事項:** ドラフト記載の異常時停止・通知を採用するか、WCS状態の再取得・表示をどのように扱うか、各個モード時の停止操作が必要か。

## WCS-FUNC-003 マップ情報

- **分類:** Partially implemented in Vue
- **既存Vue実装:** APIから受け取ったセル、棚（`kotatsus`）、AMRおよびAMR経路情報をマップとして描画する。
- **関連ソース:** [WarehouseMap.vue](../../frontend/src/components/map/WarehouseMap.vue#L728)、[WarehouseMap.vue](../../frontend/src/components/map/WarehouseMap.vue#L1201)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L141)、[WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L3)
- **現在のUI動作:** 初回表示時にマップ情報を取得し、500ミリ秒間隔で再取得する。取得中の重複要求はスキップする。マップ上でAMR・セル・棚を選択でき、地図の移動・ズーム等も備える。取得失敗時はエラーを表示し、コンソールにも記録する。
- **API依存:** `GET /rms_map_monitor`。データ型は `MapData`、`MapCell`、`Amr`、`Kotatsu` としてVueサービスに記載される。
- **仕様との差・未記載動作:**
  - WCS-FUNC-003ドラフトの表示フィルタは確認できない。マップ選択は各個操作への対象連携に使われる。
  - AMRの経路線は描画するが、使用中／未使用の経路状態を独立した情報として表示する根拠は確認できない。
  - レイアウトの現在時刻表示はあるが、マップデータの更新時刻表示ではない。
  - ドラフトはデータベースから最新情報を取得すると記載するが、Vueから確認できるのはAPI呼び出しまでであり、データベース取得の実態はCannot determine。
  - エラーは表示され、定期更新により次の取得も行われる。ドラフト記載の明示的な再試行操作は確認できない。
- **不足機能・未確認事項:** フィルタ、更新時刻、経路状態表示はVue上で確認できない。返却データの鮮度・正確性とデータベース連携はCannot determine。
- **未決事項:** 500ミリ秒更新を意図した仕様とするか、フィルタ・更新時刻・経路状態表示を要求するか。これらの詳細は機能一覧では未定義。

## WCS-FUNC-004 異常情報

- **分類:** Partially implemented in Vue
- **既存Vue実装:** WCSおよびRMSのエラー一覧・詳細表示がある。
- **関連ソース:** [ErrorInformation.vue](../../frontend/src/components/error/ErrorInformation.vue#L40)、[ErrorInformation.vue](../../frontend/src/components/error/ErrorInformation.vue#L99)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L34)
- **現在のUI動作:** 初回表示時にWCS/RMSエラーを取得し、未完了項目を発生時刻の降順で表示する。詳細表示、手動再読み込み、確認ダイアログを経由したリセット操作がある。取得エラーは画面に表示される。
- **API依存:** `GET /get_error_list`、`POST /error/reset`。データ型にエラーコード、発生日時、レベル、カテゴリ、詳細、対応内容等が定義される。
- **仕様との差・未記載動作:**
  - 機能一覧の表示要求に加えて、Vueはエラーのリセット操作を提供する。WCS-FUNC-004ドラフトはこの機能を確定要求とせず、AI提案で対象外としている。
  - 未完了項目のみ表示する絞り込み、降順ソート、詳細項目、手動再読込はドラフトで具体化されていない。
  - 自動定期更新は見つからない。再取得は初回表示、手動操作、リセット後に行う。
  - 取得エラー時も以前に取得した一覧は保持されるが、表示上の古いデータ識別は見つからない。
- **不足機能・未確認事項:** ドラフトのAI提案にある取得失敗時の情報鮮度の区別はVue上で明示されない。リセット後のサーバー側状態変更・保存はCannot determine。
- **未決事項:** リセットをFUNC-004の範囲に含めるか、表示フィールドと完了扱いの条件、更新頻度・取得失敗時に古い一覧をどう扱うか、管理者権限の確認方法。

## WCS-FUNC-005 各個操作

- **分類:** Partially implemented in Vue
- **既存Vue実装:** AMR単体移動、棚搬送、積載移動、キャンセルの各操作要求を送信するUIがある。
- **関連ソース:** [IndividualOperation.vue](../../frontend/src/components/control/IndividualOperation.vue#L54)、[IndividualOperation.vue](../../frontend/src/components/control/IndividualOperation.vue#L205)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L197)、[WarehouseMap.vue](../../frontend/src/components/map/WarehouseMap.vue#L1176)
- **現在のUI動作:** 個別操作モード（mode `0`）で操作可能。マップ上で選択したAMR・セル・棚の値をフォームに反映し、操作ごとの空欄チェックと確認ダイアログの後、API要求を送る。要求が成功として返ると成功トースト、例外時はエラートーストを表示する。
- **API依存:** `POST /rms_manual_move`、`POST /rms_manual_load`、`POST /rms_manual_fetch`、`POST /rms_manual_cancel`。
- **仕様との差・未記載動作:**
  - ドラフトで未定の入力項目について、Vueは単体移動にAMR ID・セル、棚搬送／積載移動に棚ID・セル、キャンセルにAMR IDを使用する。棚搬送・積載移動ではAMR IDを任意で追加送信する。
  - 回転角度の入力欄があるが、操作要求のペイロードには含まれない。
  - 個別操作モードでのみ実行できる制約と確認ダイアログは、ドラフトの確定事項ではない。
  - API要求のPromiseが解決すると実移動完了の確認なしに「成功」と表示する。ドラフトのAI提案にある「結果未確認を成功と誤認させない」とは異なる。
  - Vueの棚搬送／積載移動呼出しは任意の `robot_id` を渡し得るが、サービス関数の型宣言は `shelf_id` と `cell_code` のみ。
- **不足機能・未確認事項:** タスク状態や物理的な移動完了確認はVue上で見つからない。入力の妥当性、キャンセルの対象、各APIの受付・完了意味、安全条件、認可はCannot determine。
- **未決事項:** 操作別の正式な入力、回転角度の扱い、個別モード制限、棚搬送／積載移動の区別、キャンセル対象と完了判定。安全条件はVue実装から推定しない。

## WCS-FUNC-006 マップ情報初期化

- **分類:** Not found in Vue
- **既存Vue実装:** 初期化画面、操作、APIサービス関数は確認できない。
- **関連ソース:** [WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L3)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L141)（確認対象のレイアウトとAPIサービス）
- **現在のUI動作:** 各個操作・マップ表示はあるが、マップ初期化操作は見つからない。
- **API依存:** Vueサービスに初期化APIは見つからない。バックエンドに機能があるかはCannot determine。
- **仕様との差:** 機能一覧とドラフトは「起動状態でマップを初期化する」とするが、Vueで対応する機能は未確認。機能一覧の要求欄「RMS」は原文のままであり、必須／任意とは解釈しない。
- **不足機能:** Vue上の初期化操作・結果表示は見つからない。
- **未決事項:** 「起動状態」の対象・意味、初期化対象と完了条件、運転中の可否と現場安全条件、RMS欄の意味。安全性は未確認。

## WCS-FUNC-007 受入間口情報

- **分類:** Not found in Vue
- **既存Vue実装:** 受入間口情報を表示する画面・コンポーネントは確認できない。
- **関連ソース:** [WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L3)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L141)（確認対象の画面構成とAPIサービス）
- **現在のUI動作:** 対応する画面動作は見つからない。
- **API依存:** Vueサービスに受入間口情報のAPI関数は見つからない。バックエンドのデータ・API有無はCannot determine。
- **仕様との差:** 機能一覧およびドラフトが要求する受入間口情報表示はVueで確認できない。
- **不足機能:** Vue上の受入間口表示、取得処理は見つからない。
- **未決事項:** 表示項目、対象範囲、情報源・更新頻度、設備信号を扱うか。信号仕様は未確認。

## WCS-FUNC-008 Nut無人付け設備

- **分類:** Not found in Vue
- **既存Vue実装:** Nut無人付け設備情報を表示する画面・コンポーネントは確認できない。
- **関連ソース:** [WcsLayout.vue](../../frontend/src/layouts/WcsLayout.vue#L3)、[manageApi.ts](../../frontend/src/services/manageApi.ts#L141)（確認対象の画面構成とAPIサービス）
- **現在のUI動作:** 対応する画面動作は見つからない。マップ上の棚（`kotatsus`）表示・選択は、Nut無人付け設備機能の根拠とは扱わない。
- **API依存:** VueサービスにNut設備情報のAPI関数は見つからない。設備情報やPLC連携の有無はCannot determine。
- **仕様との差:** 機能一覧およびドラフトが要求する設備情報表示はVueで確認できない。
- **不足機能:** Vue上の設備情報表示・取得処理は見つからない。
- **未決事項:** 対象設備、表示項目、情報源・更新頻度、PLC・設備信号を扱うか。メーカー固有APIや信号定義は未確認。

## 承認・確認待ち事項

1. WCS-FUNC-001～003のドラフトにある機能一覧未記載のポーリング、エラー処理、フィルタ等を要求として採用するか。
2. WCS-FUNC-004のリセット操作、表示項目、更新頻度を機能範囲に含めるか。
3. WCS-FUNC-005の入力項目、角度、操作モード制限、キャンセル対象、および要求受付と実完了の区別。
4. WCS-FUNC-006の「起動状態」と初期化の安全条件。
5. WCS-FUNC-007／008の表示情報・取得元・更新方法。
6. バックエンドの各API、認可、データ保存、RMS/RCS・AMR・設備への実際の連携結果。これらはVueソースだけでは確認できない。
