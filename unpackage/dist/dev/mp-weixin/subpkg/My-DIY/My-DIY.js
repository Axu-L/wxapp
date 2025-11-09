(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["subpkg/My-DIY/My-DIY"],{

/***/ 78:
/*!************************************************************************************!*\
  !*** D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/main.js?{"page":"subpkg%2FMy-DIY%2FMy-DIY"} ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _MyDIY = _interopRequireDefault(__webpack_require__(/*! ./subpkg/My-DIY/My-DIY.vue */ 79));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_MyDIY.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 79:
/*!*****************************************************************!*\
  !*** D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./My-DIY.vue?vue&type=template&id=7c9e4a4c&scoped=true& */ 80);
/* harmony import */ var _My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./My-DIY.vue?vue&type=script&lang=js& */ 82);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./My-DIY.vue?vue&type=style&index=0&id=7c9e4a4c&lang=scss&scoped=true& */ 84);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 32);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "7c9e4a4c",
  null,
  false,
  _My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "subpkg/My-DIY/My-DIY.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 80:
/*!************************************************************************************************************!*\
  !*** D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=template&id=7c9e4a4c&scoped=true& ***!
  \************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./My-DIY.vue?vue&type=template&id=7c9e4a4c&scoped=true& */ 81);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_template_id_7c9e4a4c_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 81:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=template&id=7c9e4a4c&scoped=true& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.userImages.length
  var l0 = _vm.showLayers
    ? _vm.__map(_vm.reversedUserImages, function (img, reversedIndex) {
        var $orig = _vm.__get_orig(img)
        var g1 = _vm.userImages.length
        return {
          $orig: $orig,
          g1: g1,
        }
      })
    : null
  var g2 = _vm.showLayers ? _vm.userImages.length : null
  var g3 = _vm.showOpacity ? Math.round(_vm.currentOpacity * 100) : null
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.showLayers = !_vm.showLayers
    }
    _vm.e1 = function ($event) {
      _vm.showLayers = false
    }
    _vm.e2 = function ($event) {
      _vm.showOpacity = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        l0: l0,
        g2: g2,
        g3: g3,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 82:
/*!******************************************************************************************!*\
  !*** D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./My-DIY.vue?vue&type=script&lang=js& */ 83);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 83:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default = {
  data: function data() {
    return {
      statusBarHeight: 0,
      canvasWidth: 0,
      canvasHeight: 0,
      // 颜色配置
      colors: [{
        name: '白色',
        color: '#FFFFFF'
      }, {
        name: '黑色',
        color: '#2C2C2C'
      }, {
        name: '红色',
        color: '#E74C3C'
      }, {
        name: '蓝色',
        color: '#3498DB'
      }, {
        name: '绿色',
        color: '#2ECC71'
      }, {
        name: '黄色',
        color: '#F1C40F'
      }, {
        name: '粉色',
        color: '#FF69B4'
      }, {
        name: '紫色',
        color: '#9B59B6'
      }],
      currentColorIndex: 0,
      // 用户上传的图片
      userImages: [],
      // 数组顺序：index 0 = z-index 10 (最底层)
      selectedImageIndex: -1,
      imageIdCounter: 0,
      // 触摸操作相关
      touchStartX: 0,
      touchStartY: 0,
      initialX: 0,
      initialY: 0,
      isMoving: false,
      // 旋转相关
      isRotating: false,
      rotateStartAngle: 0,
      initialRotation: 0,
      // 缩放相关
      isScaling: false,
      scaleStartDistance: 0,
      initialScale: 1,
      // UI控制
      showLayers: false,
      showOpacity: false,
      currentOpacity: 1
    };
  },
  computed: {
    currentColor: function currentColor() {
      return this.colors[this.currentColorIndex];
    },
    selectedImage: function selectedImage() {
      if (this.selectedImageIndex < 0 || !this.userImages[this.selectedImageIndex]) {
        return null;
      }
      return this.userImages[this.selectedImageIndex];
    },
    // 【新增】反转的图层数组，用于在 UI 上显示
    reversedUserImages: function reversedUserImages() {
      // 创建一个新数组，包含原始索引，然后反转
      return this.userImages.map(function (img, index) {
        return _objectSpread(_objectSpread({}, img), {}, {
          originalIndex: index
        });
      }).reverse();
    }
  },
  onLoad: function onLoad() {
    // 获取状态栏高度
    var systemInfo = uni.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 0;
  },
  onReady: function onReady() {
    // 获取画布尺寸
    this.getCanvasSize();
  },
  methods: {
    // 获取画布尺寸
    getCanvasSize: function getCanvasSize() {
      var _this = this;
      uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect(function (rect) {
        if (rect) {
          _this.canvasWidth = rect.width;
          _this.canvasHeight = rect.height;
        }
      }).exec();
    },
    // 返回
    goBack: function goBack() {
      uni.navigateBack();
    },
    // 保存设计
    saveDesign: function saveDesign() {
      if (this.userImages.length === 0) {
        uni.showToast({
          title: '请先添加图片',
          icon: 'none'
        });
        return;
      }
      uni.showLoading({
        title: '保存中...'
      });

      // 这里可以实现将设计保存到云端或本地的逻辑
      setTimeout(function () {
        uni.hideLoading();
        uni.showToast({
          title: '保存成功',
          icon: 'success'
        });
      }, 1000);
    },
    // 切换颜色
    changeColor: function changeColor(index) {
      this.currentColorIndex = index;
    },
    // 上传图片
    uploadImage: function uploadImage() {
      var _this2 = this;
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: function success(res) {
          var tempFilePath = res.tempFilePaths[0];
          _this2.addUserImage(tempFilePath);
        },
        fail: function fail(err) {
          console.error('选择图片失败', err);
        }
      });
    },
    // 添加用户图片
    addUserImage: function addUserImage(url) {
      var _this3 = this;
      // 确保 canvas 尺寸已获取
      if (this.canvasWidth === 0) {
        this.getCanvasSize();
        // 稍作延迟再次尝试
        setTimeout(function () {
          return _this3.addUserImage(url);
        }, 100);
        return;
      }

      // 计算图片大小为画布的1/3
      var imageSize = Math.min(this.canvasWidth, this.canvasHeight) / 3 || 120;

      // 计算居中位置
      var centerX = (this.canvasWidth - imageSize) / 2 || 100;
      var centerY = (this.canvasHeight - imageSize) / 2 || 150;
      var newImage = {
        id: this.imageIdCounter++,
        url: url,
        x: centerX,
        y: centerY,
        width: imageSize,
        height: imageSize,
        rotation: 0,
        scale: 1,
        opacity: 1
      };
      this.userImages.push(newImage);
      this.selectedImageIndex = this.userImages.length - 1;
    },
    // 选择图片
    selectImage: function selectImage(index) {
      this.selectedImageIndex = index;
    },
    // 删除图片
    deleteImage: function deleteImage(index) {
      var _this4 = this;
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这张图片吗？',
        success: function success(res) {
          if (res.confirm) {
            _this4.userImages.splice(index, 1);
            if (_this4.selectedImageIndex === index) {
              _this4.selectedImageIndex = -1; // 删除后取消选中
            } else if (_this4.selectedImageIndex > index) {
              _this4.selectedImageIndex -= 1; // 调整选中索引
            }
          }
        }
      });
    },
    // 清空所有图片
    clearAllImages: function clearAllImages() {
      var _this5 = this;
      if (this.userImages.length === 0) {
        uni.showToast({
          title: '没有可清空的图片',
          icon: 'none'
        });
        return;
      }
      uni.showModal({
        title: '确认清空',
        content: '确定要清空所有图片吗？',
        success: function success(res) {
          if (res.confirm) {
            _this5.userImages = [];
            _this5.selectedImageIndex = -1;
          }
        }
      });
    },
    // 触摸开始 - 移动图片
    handleTouchStart: function handleTouchStart(e, index) {
      if (this.isRotating || this.isScaling) return;
      this.isMoving = true;
      this.selectedImageIndex = index;
      this.touchStartX = e.touches[0].clientX;
      this.touchStartY = e.touches[0].clientY;
      this.initialX = this.userImages[index].x;
      this.initialY = this.userImages[index].y;
    },
    // 触摸移动 - 移动图片
    handleTouchMove: function handleTouchMove(e, index) {
      if (!this.isMoving || this.isRotating || this.isScaling) return;
      var deltaX = e.touches[0].clientX - this.touchStartX;
      var deltaY = e.touches[0].clientY - this.touchStartY;
      this.userImages[index].x = this.initialX + deltaX;
      this.userImages[index].y = this.initialY + deltaY;
    },
    // 触摸结束
    handleTouchEnd: function handleTouchEnd() {
      this.isMoving = false;
    },
    // 开始旋转
    startRotate: function startRotate(e, index) {
      var _this6 = this;
      this.isRotating = true;
      this.selectedImageIndex = index;
      var img = this.userImages[index];
      // 【修复】旋转和缩放的中心点应该是相对于画布的绝对中心
      var canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
      canvasRect.exec(function (rect) {
        if (!rect[0]) return;
        var canvasX = rect[0].left;
        var canvasY = rect[0].top;
        var centerX = canvasX + img.x + img.width / 2;
        var centerY = canvasY + img.y + img.height / 2;
        var touchX = e.touches[0].clientX;
        var touchY = e.touches[0].clientY;
        _this6.rotateStartAngle = Math.atan2(touchY - centerY, touchX - centerX);
        _this6.initialRotation = img.rotation;
      });
    },
    // 旋转中
    rotating: function rotating(e, index) {
      var _this7 = this;
      if (!this.isRotating) return;
      var img = this.userImages[index];
      var canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
      canvasRect.exec(function (rect) {
        if (!rect[0]) return;
        var canvasX = rect[0].left;
        var canvasY = rect[0].top;
        var centerX = canvasX + img.x + img.width / 2;
        var centerY = canvasY + img.y + img.height / 2;
        var touchX = e.touches[0].clientX;
        var touchY = e.touches[0].clientY;
        var currentAngle = Math.atan2(touchY - centerY, touchX - centerX);
        var deltaAngle = (currentAngle - _this7.rotateStartAngle) * (180 / Math.PI);
        _this7.userImages[index].rotation = _this7.initialRotation + deltaAngle;
      });
    },
    // 结束旋转
    endRotate: function endRotate() {
      this.isRotating = false;
    },
    // 开始缩放
    startScale: function startScale(e, index) {
      var _this8 = this;
      this.isScaling = true;
      this.selectedImageIndex = index;
      var img = this.userImages[index];
      var canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
      canvasRect.exec(function (rect) {
        if (!rect[0]) return;
        var canvasX = rect[0].left;
        var canvasY = rect[0].top;
        var centerX = canvasX + img.x + img.width / 2;
        var centerY = canvasY + img.y + img.height / 2;
        var touchX = e.touches[0].clientX;
        var touchY = e.touches[0].clientY;
        _this8.scaleStartDistance = Math.sqrt(Math.pow(touchX - centerX, 2) + Math.pow(touchY - centerY, 2));
        _this8.initialScale = img.scale;
      });
    },
    // 缩放中
    scaling: function scaling(e, index) {
      var _this9 = this;
      if (!this.isScaling) return;
      var img = this.userImages[index];
      var canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
      canvasRect.exec(function (rect) {
        if (!rect[0]) return;
        var canvasX = rect[0].left;
        var canvasY = rect[0].top;
        var centerX = canvasX + img.x + img.width / 2;
        var centerY = canvasY + img.y + img.height / 2;
        var touchX = e.touches[0].clientX;
        var touchY = e.touches[0].clientY;
        var currentDistance = Math.sqrt(Math.pow(touchX - centerX, 2) + Math.pow(touchY - centerY, 2));
        var scaleRatio = currentDistance / _this9.scaleStartDistance;
        var newScale = _this9.initialScale * scaleRatio;

        // 限制缩放范围
        newScale = Math.max(0.3, Math.min(3, newScale));
        _this9.userImages[index].scale = newScale;
      });
    },
    // 结束缩放
    endScale: function endScale() {
      this.isScaling = false;
    },
    // 调整透明度
    adjustOpacity: function adjustOpacity() {
      if (this.selectedImageIndex < 0) {
        uni.showToast({
          title: '请先选择一张图片',
          icon: 'none'
        });
        return;
      }
      this.currentOpacity = this.userImages[this.selectedImageIndex].opacity;
      this.showOpacity = true;
    },
    // 透明度改变
    onOpacityChange: function onOpacityChange(e) {
      var opacity = e.detail.value / 100;
      this.currentOpacity = opacity;
      if (this.selectedImageIndex >= 0) {
        this.userImages[this.selectedImageIndex].opacity = opacity;
      }
    },
    // 【修复】图层上移 (使用 splice 保证响应)
    moveLayerUp: function moveLayerUp(index) {
      if (index >= this.userImages.length - 1) return; // 已经在最顶层

      // 从当前位置移除
      var item = this.userImages.splice(index, 1)[0];
      // 插入到上一层的位置
      this.userImages.splice(index + 1, 0, item);

      // 更新选中索引
      if (this.selectedImageIndex === index) {
        this.selectedImageIndex = index + 1;
      } else if (this.selectedImageIndex === index + 1) {
        this.selectedImageIndex = index;
      }
    },
    // 【修复】图层下移 (使用 splice 保证响应)
    moveLayerDown: function moveLayerDown(index) {
      if (index <= 0) return; // 已经在最底层

      // 从当前位置移除
      var item = this.userImages.splice(index, 1)[0];
      // 插入到下一层的位置
      this.userImages.splice(index - 1, 0, item);

      // 更新选中索引
      if (this.selectedImageIndex === index) {
        this.selectedImageIndex = index - 1;
      } else if (this.selectedImageIndex === index - 1) {
        this.selectedImageIndex = index;
      }
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 84:
/*!***************************************************************************************************************************!*\
  !*** D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=style&index=0&id=7c9e4a4c&lang=scss&scoped=true& ***!
  \***************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./My-DIY.vue?vue&type=style&index=0&id=7c9e4a4c&lang=scss&scoped=true& */ 85);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_My_DIY_vue_vue_type_style_index_0_id_7c9e4a4c_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 85:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/桌面/Axu-X共享/code/小程序/Axu-wxapp/subpkg/My-DIY/My-DIY.vue?vue&type=style&index=0&id=7c9e4a4c&lang=scss&scoped=true& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[78,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/subpkg/My-DIY/My-DIY.js.map