# 部署方式
## localfile模式
[本地模式设置文档](https://labelstud.io/guide/storage_local#Tasks-with-local-storage-file-references)

### 环境变量
```
LABEL_STUDIO_LOCAL_FILES_SERVING_ENABLED=true
LOCAL_FILES_SERVING_ENABLED=true
LABEL_STUDIO_LOCAL_FILES_DOCUMENT_ROOT=/Users/dingliantao/codes/image-video-data-annotation-tool/outputs
```
### 界面导入
TODO
### 预标注json格式
```json
{
    "id": "region_00380_tile_0011",
    "data": {
      "image": "/data/local-files/?d=0910/damage_tiles/region_00380_tile_0011.jpg"
    },
    "predictions": [
      {
        "model_version": "tree-damage-pre-annotation-v2",
        "score": 0.0,
        "result": []
      }
    ]
  }
```
### 同步