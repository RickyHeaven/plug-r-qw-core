## UploadGroup

支持本地上传或直接上传到服务器、上传文件列表展示或缩略图展示或不展示等功能的上传组件

### 属性

- modelValue 数组/数字/字符串/文件对象，组件的值，推荐用*v-model* 绑定，默认：`[]`

- url 字符串，文件上传地址（远程上传时），如：`http://myfileurl.com/flie`，默认取`window.g.mgrURL + '/web/v1/fsc/file'`（未配置`window.g.mgrURL`时为`''`）

- data 对象，文件上传接口其他参数（远程上传时），默认：`{appId: 0,moduleId: 0,typeId: 0}`

- manualUpload 布尔类型，是否开启本地上传模式，默认false（远程上传），给该字段赋值`true`时开启本地上传，该模式适合需要通过该组件获取到文件对象的集合（v-model），然后自己处理上传到服务器的逻辑的情况。

- maxSize 正数，单个文件大小限制，默认0，不限制

- length 正整数，可传文件个数，默认0，不限制

- showUploadList 布尔类型，是否展示上传列表，默认true,展示

- withCredentials 布尔类型，是否支持发送 cookie 凭证信息,默认true

- multiple 布尔类型，选择文件时是否可以多选，默认false

- format 数组，文件格式限制（后缀名），默认`[]`，不限制

- showImg 布尔类型，是否开启缩略图模式，如果上传列表里有非图片文件，会自动转换成列表模式，默认false,不开启

- disabled 是否禁用组件（禁用后仅展示已有文件，如表单修改时文件不可修改），默认false,不禁用

### 事件

- on-change 组件值改变，返回改变后的值（远程上传模式为文件id或id集合，本地上传模式为文件对象或文件对象集合）

### 注意

- 远程上传模式的接口数据格式是固定的：以 `multipart/form-data` 提交，文件字段为 `files`，`data` 中的字段作为附加 form-data 一并提交。默认地址为 `window.g.mgrURL + '/web/v1/fsc/file'`（未配置 `window.g.mgrURL` 时为 `''`），使用前需通过 `url` 传入你自己的上传接口地址；如果你的接口数据格式与上述约定不同，建议使用本地模式（`manualUpload`）拿到文件对象后自行上传，或直接使用 view-ui-plus 的 upload 组件

- 远程上传每次只传一个文件，接口建议写成多文件上传以更实用；本库示例项目中的 `uploadGroupEX` 有使用示例，`node-serve` 中有 NodeJS 版接口可供参考。

- 文件上传接口返回数据格式需如下：

  ```
    {
      code:0,/*表示上传成功*/
      data:[
        {
          id:XXX,
          mimeType:XXX/*文件类型，对应file对象的type，如：image/jpeg*/
        }
      ]
    }

    ps:返回的id不能为0
  ```

- 文件下载接口需为`url+'/'+id+'/download'`，其中url为文件上传地址，id为文件上传成功接口返回的文件id

- 文件信息获取地址为`url+'/'+id`，用于在界面上根据id反显文件，返回数据格式需如下：
  ```
    {
      data:{
        returnValue:[
          {
            id:XXX,
            name:XXX,
            mimeType:XXX/*文件类型，对应file对象的type，如：image/jpeg*/
          }
        ]
      }
    }
  ```