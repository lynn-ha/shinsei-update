# Vue.js コンポーネント開発ルール

## 1. 目的 (Purpose)

本ルールは、Vue.jsを使用したWCS汎用フロントエンド開発において、メンバー間でコーディング方法を統一することを目的とします。

各コンポーネントの役割や記述方法を統一することで、コードの可読性・再利用性・保守性を向上させ、他のメンバーが作成したプログラムも理解・修正しやすい構成を目指します。

## 2. 開発基本方針 (Basic Development Rule)

本プロジェクトでは、以下の開発方式を基本とします。

| 項目                   | 開発ルール                 |
| ---------------------- | -------------------------- |
| フレームワーク         | Vue 3                      |
| 言語                   | TypeScript                 |
| API通信                | Fetch API                  |
| コンポーネントスタイル | Composition API            |
| Script記述             | `<script setup lang="ts">` |
| テンプレート           | HTMLベースのVue Template   |
| CSS                    | `<style scoped>`           |
| コードフォーマット     | ESLint / Prettier          |

原則として、新規コンポーネントはComposition APIと`<script setup>`を使用して作成します。

## 3. ファイル・命名規則 (File Naming Rule)

### 3.1 Vueファイル・変数・関数の命名 (File, Variables and Function Names)

Vueコンポーネントのファイル名はPascalCase（先頭を大文字にする形式）で統一します。

| 対象               | 命名規則                                   | 例                 |
| ------------------ | ------------------------------------------ | ------------------ |
| Vue Component      | パスカルケース（Pascal Case）              | `WarehouseMap.vue` |
| View               | パスカルケース（Pascal Case） + View       | `ManageView.vue`   |
| Layout(レイアウト) | パスカルケース（Pascal Case） + Layout     | `WcsLayout.vue`    |
| Service(サービス)  | キャメルケース（Camel Case）               | `manageApi.ts`     |
| Type / Interface   | パスカルケース（Pascal Case）              | `MapData`, `Amr`   |
| Variable(変数名)   | キャメルケース（Camel Case）               | `selectedRobot`    |
| Function(関数名)   | キャメルケース（Camel Case）               | `getMapData()`     |
| Constant(一定)     | アッパースネークケース（UPPER_SNAKE_CASE） |

### 3.2 HTMLとJavaScript / TypeScriptの命名規則

Vueでは、HTMLのTemplate内とJavaScript / TypeScriptのScript内で、命名方法を使い分けます。

- **Template（HTML）内：kebab-case（ケバブケース）**
  - 単語をハイフン（`-`）でつなぎます。
  - Propsの属性名やイベント名などに使用します。
- **Script（JavaScript / TypeScript）内：camelCase（キャメルケース）**
  - 2つ目以降の単語の先頭を大文字にします。
  - 変数名、関数名、Props名、Emit名などに使用します。

| 対象      | Template（HTML）内      | Script内                          |
| --------- | ----------------------- | --------------------------------- |
| Props     | `robot-id`              | `robotId`                         |
| Props     | `selected-mode`         | `selectedMode`                    |
| Event     | `@robot-selected`       | `robotSelected`                   |
| Event     | `@update:selected-mode` | `update:selectedMode`             |
| CSS Class | `robot-list`            | 原則としてCSSクラス名もkebab-case |

**記述例：**

```vue
<script setup lang="ts">
// Script内：camelCase
defineProps<{
  robotId: number
  selectedMode: number
}>()

const emit = defineEmits<{
  robotSelected: [robotId: number]
}>()
</script>

<template>
  <!-- Template内：kebab-case -->
  <RobotStatus
    :robot-id="9990001"
    :selected-mode="selectedMode"
    @robot-selected="emit('robotSelected', 9990001)"
  />
</template>
```

※Script内では`robotId`、Template内では`robot-id`のように記述します。VueがTemplate側のkebab-caseをScript側のcamelCaseに対応付けます。

### 3.3 コンポーネントの保存場所 (Where to save the component)

コンポーネントの役割に応じてディレクトリを分けて管理します。

```text
src/
├── components/
│   ├── control/
│   │   ├── IndividualOperation.vue
│   │   └── RmsWcsControl.vue
│   ├── error/
│   │   ├── ErrorInformation.vue
│   │   └── RmsWcsControlToastMessage.vue
│   ├── map/
│   │   ├── WarehouseMap.vue
│   ├── shared/
│   │   ├── ConfirmDialog.vue
│   │   └── ToastMessage.vue
│   ├── ui/
│       └── BaseButton.vue
│
├── layouts/
│   └── WcsLayout.vue
│
├── router/
│    └── index.ts
│
├── services/
│   └── manageApi.ts
│
├── stores/
│   └── counter.ts
│
├── views/
│   ├── LiftWorkerView.vue
│   └── ManageView.vue
│
└── App.vue
└── main.ts
```

※上記は構成例です。実際のプロジェクト構成に合わせて管理します。

## 4. Vueコンポーネントの基本構成

Vueファイルは、原則として以下の順番で記述します。

1. `<script setup lang="ts">`：変数、関数、Props、Emitsなど
2. `<template>`：画面表示、HTML構造
3. `<style scoped>`：コンポーネント固有のCSS

### 基本テンプレート

```vue
<script setup lang="ts">
// 1. Imports

// 2. Types and Interfaces

// 3. Props and Emits

// 4. Variables

// 5. Computed Properties

// 6. Functions

// 7. Lifecycle Hooks
</script>

<template>
  <!-- Screen elements -->
</template>

<style scoped>
/* Component-specific CSS */
</style>
```

### 4.1 Scriptの記述ルール

`<script setup lang="ts">`を使用し、TypeScriptで変数や関数の型を明確にします。

```vue
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'

// Type definition
interface Robot {
  id: number
  status: string
}

// Variables
const selectedRobot = ref<number | null>(null)
const robots = ref<Robot[]>([])

// Computed
const robotCount = computed(() => robots.value.length)

// Function
function selectRobot(id: number): void {
  selectedRobot.value = id
}

// Lifecycle
onMounted(() => {
  console.log('Component mounted')
})
</script>
```

**Script内の命名ルール：**

- 変数名・関数名はcamelCaseに統一します。
- Props名・Emit名もcamelCaseで定義します。
- 定数は原則としてUPPER_SNAKE_CASEを使用します。

### 4.2 Templateの記述ルール

画面表示には`<template>`を使用します。

- HTMLタグとVueディレクティブを使用して画面を構成します。
- `v-if`、`v-for`、`v-model`、`@click`などを適切に使用します。
- 複雑な処理はTemplate内に直接記述せず、Script側の関数やComputedに分けます。
- `v-for`を使用する場合は、原則として`:key`を指定します。
- HTML属性名、Props名、イベント名などは原則としてkebab-caseで記述します。
- CSSクラス名もkebab-caseで統一します。

```vue
<template>
  <div class="robot-list">
    <h2>AMR一覧</h2>

    <div v-for="robot in robots" :key="robot.id" class="robot-item">
      <span>{{ robot.id }}</span>
      <span>{{ robot.status }}</span>

      <BaseButton label="選択" color="primary" size="small" @click="selectRobot(robot.id)" />
    </div>
  </div>
</template>
```

### 4.3 Styleの記述ルール

コンポーネント固有のCSSは`<style scoped>`に記述します。

- 原則として`scoped`を付け、他のコンポーネントへのCSSの影響を防ぎます。
- 同じCSSを複数の画面で使用する場合は、共通CSS化を検討します。
- 共通ボタンなどのデザインは、可能な限り共通UIコンポーネントで管理します。
- CSSクラス名はkebab-caseで統一します。

```vue
<style scoped>
.robot-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.robot-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}
</style>
```

## 5. 他のコンポーネントの使用方法

他のコンポーネントを使用する場合は、`import`で読み込み、Template内でコンポーネント名を指定します。

### 5.1 Import

```ts
import BaseButton from '@/components/ui/BaseButton.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
```

### 5.2 Templateで使用

```vue
<template>
  <div>
    <BaseButton label="登録" color="success" size="medium" @click="registerData" />

    <ConfirmDialog
      v-model="showConfirmDialog"
      title="確認"
      message="登録しますか？"
      @confirm="registerData"
    />
  </div>
</template>
```

### 5.3 共通コンポーネントの使用方針

| Component         | 役割           |
| ----------------- | -------------- |
| BaseButton.vue    | 共通ボタン     |
| BaseInput.vue     | 共通入力欄     |
| BaseSelect.vue    | 共通選択欄     |
| ConfirmDialog.vue | 確認ダイアログ |
| ToastMessage.vue  | 通知メッセージ |

複数の画面で共通利用する部品は、既存の共通コンポーネントを優先して使用します。

ただし、すべてのHTML要素を個別コンポーネントにする必要はありません。再利用性や保守性が必要な場合に共通化します。

## 6. 変数の宣言方法 (How to declare a variable)

### 6.1 refを使用する

画面表示に使用する値や、変更に応じて画面を更新したい値には`ref()`を使用します。

```ts
import { ref } from 'vue'

const robotId = ref<string>('')
const isLoading = ref<boolean>(false)
const selectedMode = ref<number>(0)
```

値を変更する場合は、Script内では`.value`を使用します。

```ts
robotId.value = '9990001'
isLoading.value = true
```

Template内では`.value`を付けずに使用できます。

```vue
<template>
  <p>{{ robotId }}</p>
</template>
```

### 6.2 通常の変数を使用する (Use a regular variable)

画面更新を必要としない一時的な値などには通常の変数を使用できます。

```ts
const API_TIMEOUT = 10000

let retryCount = 0
```

### 6.3 computedを使用する

既存の変数から計算して表示する値には`computed()`を使用します。

```ts
const robots = ref<Robot[]>([])

const robotCount = computed(() => {
  return robots.value.length
})
```

### 6.4 変数宣言のルール (Rules for declaration variables)

- 原則として`const`を使用します。
- 再代入が必要な場合のみ`let`を使用します。
- `var`は使用しません。
- 変数名はcamelCaseに統一します。
- TypeScriptの型を可能な限り明示します。
- 画面表示に使用する状態は`ref()`や`computed()`で管理します。

## 7. 関数の宣言方法

関数名はcamelCaseで統一し、処理内容が分かる名前を付けます。

### 7.1 通常の関数

```ts
function selectRobot(robotId: number): void {
  selectedRobot.value = robotId
}
```

### 7.2 引数と戻り値がある関数

```ts
function calculateRemaining(total: number, used: number): number {
  return total - used
}
```

### 7.3 非同期処理（async / await）

API通信など、非同期処理には`async / await`を使用します。

```ts
async function loadMapData(): Promise<void> {
  try {
    isLoading.value = true

    const result = await getMapData()
    mapData.value = result
  } catch (error) {
    console.error('マップ情報の取得に失敗しました', error)
  } finally {
    isLoading.value = false
  }
}
```

### 7.4 関数宣言のルール

- 関数名はcamelCaseに統一します。
- 関数名から処理内容が分かるようにします。
- 1つの関数には原則として1つの主な処理を持たせます。
- 引数と戻り値の型を明示します。
- API通信には`async / await`を使用します。
- エラーが発生する可能性がある処理には適切なエラー処理を設けます。

## 8. コンポーネント間のデータ連携

親コンポーネントと子コンポーネントの間では、PropsとEmitsを使用します。

### 8.1 Props：親から子へデータを渡す

子コンポーネント側ではcamelCaseでPropsを定義します。

```vue
<!-- Child Component -->
<script setup lang="ts">
defineProps<{
  robotId: number
  status: string
}>()
</script>

<template>
  <p>Robot ID: {{ robotId }}</p>
  <p>Status: {{ status }}</p>
</template>
```

親コンポーネントから使用する場合は、Template内でkebab-caseにします。

```vue
<RobotStatus :robot-id="9990001" status="RUNNING" />
```

### 8.2 Emits：子から親へイベントを通知する

子コンポーネント側ではcamelCaseでイベント名を定義します。

```vue
<!-- Child Component -->
<script setup lang="ts">
const emit = defineEmits<{
  robotSelected: [robotId: number]
}>()
</script>

<template>
  <button @click="emit('robotSelected', 9990001)">選択</button>
</template>
```

親コンポーネントでイベントを受け取る場合は、kebab-caseで記述します。

```vue
<RobotStatus @robot-selected="selectRobot" />
```

親子間のデータ連携では、Propsでデータを渡し、Emitsでイベントを通知することを基本とします。

子コンポーネントから親の状態を直接変更しないようにします。

## 9. API通信の記述ルール

Flask APIとの通信処理は、原則として`services/`で管理します。

画面コンポーネント内にAPI通信処理を直接記述せず、Serviceの関数を呼び出して使用します。

```ts
// services/manageApi.ts
export function getRobotStatus() {
  return request<Robot[]>('/robot_status')
}
```

```ts
// Component
import { getRobotStatus } from '@/services/manageApi'

async function loadRobotStatus() {
  try {
    robots.value = await getRobotStatus()
  } catch (error) {
    console.error(error)
  }
}
```

APIのURL、HTTP Method、Request、Responseなどの詳細はAPI仕様書に従います。

## 10. コーディング上の注意事項

| No. | 項目       | ルール                                              |
| --: | ---------- | --------------------------------------------------- |
|   1 | 命名       | HTML内はkebab-case、Script内はcamelCaseを基本とする |
|   2 | ファイル名 | VueコンポーネントはPascalCaseで統一する             |
|   3 | 定数       | UPPER_SNAKE_CASEを使用する                          |
|   4 | 型定義     | TypeScriptの型を明示する                            |
|   5 | 再利用     | 共通部品は既存コンポーネントを利用する              |
|   6 | API通信    | Serviceに分離する                                   |
|   7 | CSS        | 原則としてscoped CSSを使用する                      |
|   8 | コメント   | 複雑な処理や業務上の理由を中心に記述する            |
|   9 | エラー処理 | APIやユーザー操作で発生するエラーを適切に処理する   |
|  10 | 整形       | ESLint / Prettierの設定に従う                       |

## 11. 開発ルールの運用

本ルールは初期開発ルールとして運用します。

開発中に問題点や改善案が見つかった場合は、チーム内で確認し、必要に応じてREADME.mdを更新します。

新しいコンポーネントを作成する際は、既存のコンポーネントやServiceを確認し、同じ機能や処理を重複して作成しないようにします。
