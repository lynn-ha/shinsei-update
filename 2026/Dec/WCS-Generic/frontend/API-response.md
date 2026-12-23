## GET /wcs/manage/api/v1/get_wcs_state
{
    "data": {
        "auto_running": 1,
        "mode": 1,
        "preparation_ok": 1,
        "state": "Auto_running"
    },
    "message": "OK",
    "status": 200
}

## GET /wcs/manage/api/v1/rms_status
成功の場合
{
    "data": {
        "job_status": "RUNNING",
        "system_status": "RUNNING"
    },
    "message": "OK",
    "status": 200
}


失敗の場合
{
    "data": {
        "job_status": "RUNNING",
        "system_status": "STOP"
    },
    "message": "OK",
    "status": 200
}
{
    "data": {
        "job_status": "STOPPED",
        "system_status": "OFFLINE"
    },
    "message": "OK",
    "status": 200
}

{
    "data": {
        "job_status": "STOP",
        "system_status": "STOP"
    },
    "message": "OK",
    "status": 200
}

## GET /wcs/manage/api/v1/wcs_set_mode
{"data":{"mode":1},"message":"OK","status":200}

## Button	API endpoint	Required fields confirmed by Flask
単体移動	/rms_manual_move	No explicit validation shown
棚搬送	/rms_manual_load	shelf_id, cell_code
積載移動	/rms_manual_fetch	shelf_id, cell_code
キャンセル	/rms_manual_cancel	robot_id

## GET /wcs/manage/api/v1/rms_map_monitor
{
    "data": {
        "amrs": [
            {
                "angle": -179.0,
                "color": "green",
                "id": 9990001,
                "location_x": 380.0,
                "location_y": 215.2,
                "path": [
                    {
                        "x": 9.5,
                        "y": 5.38,
                        "z": 1
                    },
                    {
                        "x": 12.0,
                        "y": 5.38,
                        "z": 1
                    },
                    {
                        "x": 12.0,
                        "y": 6.88,
                        "z": 1
                    },
                    {
                        "x": 9.5,
                        "y": 6.88,
                        "z": 1
                    }
                ],
                "robotId": 9990001,
                "status": "NORMAL"
            },
            {
                "angle": -90.0,
                "color": "green",
                "id": 9990002,
                "location_x": 600.0,
                "location_y": 215.2,
                "path": [],
                "robotId": 9990002,
                "status": "NORMAL"
            }
        ],
        "cells": [
            {
                "cellCode": "10051025",
                "color": "#ffcc00",
                "height": 30,
                "location_x": 380,
                "location_y": 215,
                "width": 30
            },
            {
                "cellCode": "10051035",
                "color": "#cccccc",
                "height": 34,
                "location_x": 380,
                "location_y": 245,
                "width": 34
            },
            {
                "cellCode": "10151045",
                "color": "#cccccc",
                "height": 30,
                "location_x": 380,
                "location_y": 275,
                "width": 30
            },
            {
                "cellCode": "10251015",
                "color": "#cccccc",
                "height": 30,
                "location_x": 440,
                "location_y": 215,
                "width": 30
            },
            {
                "cellCode": "10251025",
                "color": "#cccccc",
                "height": 34,
                "location_x": 440,
                "location_y": 245,
                "width": 34
            },
            {
                "cellCode": "10251035",
                "color": "#cccccc",
                "height": 30,
                "location_x": 440,
                "location_y": 275,
                "width": 30
            },
            {
                "cellCode": "10351045",
                "color": "#cccccc",
                "height": 30,
                "location_x": 480,
                "location_y": 155,
                "width": 30
            },
            {
                "cellCode": "10451015",
                "color": "#cccccc",
                "height": 30,
                "location_x": 480,
                "location_y": 215,
                "width": 30
            },
            {
                "cellCode": "10451025",
                "color": "#cccccc",
                "height": 34,
                "location_x": 480,
                "location_y": 245,
                "width": 34
            },
            {
                "cellCode": "10451035",
                "color": "#cccccc",
                "height": 30,
                "location_x": 480,
                "location_y": 275,
                "width": 30
            },
            {
                "cellCode": "10551005",
                "color": "#cccccc",
                "height": 34,
                "location_x": 480,
                "location_y": 120,
                "width": 34
            },
            {
                "cellCode": "10651005",
                "color": "#cccccc",
                "height": 34,
                "location_x": 540,
                "location_y": 245,
                "width": 34
            },
            {
                "cellCode": "10651015",
                "color": "#ffcc00",
                "height": 34,
                "location_x": 600,
                "location_y": 245,
                "width": 34
            },
            {
                "cellCode": "10751005",
                "color": "#cccccc",
                "height": 30,
                "location_x": 540,
                "location_y": 155,
                "width": 30
            },
            {
                "cellCode": "10751015",
                "color": "#cccccc",
                "height": 30,
                "location_x": 540,
                "location_y": 215,
                "width": 30
            },
            {
                "cellCode": "10751025",
                "color": "#cccccc",
                "height": 30,
                "location_x": 540,
                "location_y": 275,
                "width": 30
            },
            {
                "cellCode": "10851005",
                "color": "#ffcc00",
                "height": 30,
                "location_x": 600,
                "location_y": 155,
                "width": 30
            },
            {
                "cellCode": "10851015",
                "color": "#ffcc00",
                "height": 30,
                "location_x": 600,
                "location_y": 215,
                "width": 30
            },
            {
                "cellCode": "10851025",
                "color": "#cccccc",
                "height": 30,
                "location_x": 600,
                "location_y": 275,
                "width": 30
            }
        ],
        "kotatsus": [
            {
                "angle": 180,
                "color": "gray",
                "height": 55.839999999999996,
                "id": "00000003",
                "location_x": 600.0,
                "location_y": 155.2,
                "shelfCode": "00000003",
                "width": 55.839999999999996
            },
            {
                "angle": 180,
                "color": "gray",
                "height": 55.839999999999996,
                "id": "00000002",
                "location_x": 600.0,
                "location_y": 215.2,
                "shelfCode": "00000002",
                "width": 55.839999999999996
            },
            {
                "angle": 0,
                "color": "gray",
                "height": 55.839999999999996,
                "id": "00000001",
                "location_x": 380.0,
                "location_y": 215.2,
                "shelfCode": "00000001",
                "width": 55.839999999999996
            }
        ],
        "siza": {
            "x": 1000,
            "y": 1000
        },
        "size": [
            1000,
            1000
        ]
    },
    "message": "OK",
    "status": 200
}

## RMS restart
/usr/local/geekplus/script_tools/tomcat_manager.py restart tomcat-rms

## Simulation run
bash /usr/local/simulation/rms_simulator.sh