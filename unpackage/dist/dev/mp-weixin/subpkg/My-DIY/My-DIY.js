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
try {
  components = {
    uniNavBar: function () {
      return __webpack_require__.e(/*! import() | uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar */ "uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar").then(__webpack_require__.bind(null, /*! @/uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar.vue */ 113))
    },
    uniIcons: function () {
      return Promise.all(/*! import() | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 120))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.designImages.length
  var g1 = _vm.designImages.length
  var g2 = _vm.designImages.length
  var l0 =
    g2 > 0
      ? _vm.__map(_vm.reversedDesignImages, function (image, displayIndex) {
          var $orig = _vm.__get_orig(image)
          var g3 = _vm.designImages.length
          var g4 = _vm.designImages.length
          return {
            $orig: $orig,
            g3: g3,
            g4: g4,
          }
        })
      : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        g1: g1,
        g2: g2,
        l0: l0,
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
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 100));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 102));
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 18));
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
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
  components: {},
  computed: {
    // 反转图片列表显示顺序，新图片显示在上方
    reversedDesignImages: function reversedDesignImages() {
      return (0, _toConsumableArray2.default)(this.designImages).reverse();
    }
  },
  data: function data() {
    return {
      // 选中的颜色
      selectedColor: '#FFFFFF',
      // 设计图案列表 - 支持多张图片
      designImages: [],
      // 图片数组，每个元素包含 {url, transform, id, zIndex}
      selectedImageId: null,
      // 当前选中的图片ID
      nextImageId: 1,
      // 下一个图片ID

      // Canvas相关状态
      canvasWidth: 600,
      // Canvas逻辑宽度（CSS显示尺寸）
      canvasHeight: 600,
      // Canvas逻辑高度（CSS显示尺寸）
      canvasPixelWidth: 600,
      // Canvas实际像素宽度（用于width属性）
      canvasPixelHeight: 600,
      // Canvas实际像素高度（用于height属性）
      pixelRatio: 2,
      // 设备像素比

      // 触摸状态
      touchStart: null,
      lastDistance: 0,
      lastRotation: 0,
      isDragging: false,
      isScaling: false,
      isRotating: false,
      // 颜色选项
      colorOptions: [{
        name: '纯白',
        value: '#FFFFFF'
      }, {
        name: '米黄',
        value: '#F5E6D3'
      }, {
        name: '粉色',
        value: '#FFB6C1'
      }, {
        name: '天蓝',
        value: '#87CEEB'
      }, {
        name: '薄荷绿',
        value: '#98D98E'
      }, {
        name: '淡紫',
        value: '#D8BFD8'
      }, {
        name: '珊瑚橙',
        value: '#FF7F50'
      }, {
        name: '浅灰',
        value: '#D3D3D3'
      }],
      // 预设图案
      presetPatterns: [{
        name: '李白诗句',
        url: '/static/c1.png'
      }, {
        name: '杜甫诗句',
        url: '/static/c2.png'
      }, {
        name: '苏轼诗句',
        url: '/static/c3.png'
      }, {
        name: '梅花',
        url: '/static/c4.png'
      }, {
        name: '竹子',
        url: '/static/c5.png'
      }, {
        name: '山水',
        url: '/static/c6.png'
      }]
    };
  },
  methods: {
    back: function back() {
      uni.navigateBack({
        delta: 1
      });
    },
    // 将显示索引转换为实际数组索引
    getRealIndex: function getRealIndex(displayIndex) {
      return this.designImages.length - 1 - displayIndex;
    },
    // 选择颜色
    selectColor: function selectColor(color) {
      this.selectedColor = color;
    },
    // 上传自定义图案
    uploadDesign: function uploadDesign() {
      var _this = this;
      uni.chooseImage({
        count: 9,
        // 最多允许9张图片
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: function success(res) {
          // 批量添加图片
          res.tempFilePaths.forEach(function (url) {
            _this.addImageToCanvas(url, '上传');
          });
        },
        fail: function fail() {
          uni.showToast({
            title: '上传失败',
            icon: 'none'
          });
        }
      });
    },
    // 选择图片
    selectImage: function selectImage(imageId) {
      this.selectedImageId = imageId;
      // 重新绘制所有图片，包括选中状态
      this.drawAllImages();
      uni.showToast({
        title: '已选择该图层',
        icon: 'none',
        duration: 1000
      });
    },
    // 移除图片
    removeImage: function removeImage(imageId) {
      var _this2 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        var index;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                index = _this2.designImages.findIndex(function (img) {
                  return img.id === imageId;
                });
                if (index !== -1) {
                  uni.showModal({
                    title: '提示',
                    content: '确定要删除这张图片吗？',
                    success: function () {
                      var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(res) {
                        return _regenerator.default.wrap(function _callee$(_context) {
                          while (1) {
                            switch (_context.prev = _context.next) {
                              case 0:
                                if (!res.confirm) {
                                  _context.next = 8;
                                  break;
                                }
                                _this2.designImages.splice(index, 1);
                                if (_this2.selectedImageId === imageId) {
                                  _this2.selectedImageId = _this2.designImages.length > 0 ? _this2.designImages[0].id : null;
                                }

                                // 删除图片后重新分配zIndex
                                if (!(_this2.designImages.length > 0)) {
                                  _context.next = 7;
                                  break;
                                }
                                _context.next = 6;
                                return _this2.$nextTick();
                              case 6:
                                _this2.updateZIndexByDisplayOrder();
                              case 7:
                                _this2.drawAllImages();
                              case 8:
                              case "end":
                                return _context.stop();
                            }
                          }
                        }, _callee);
                      }));
                      function success(_x) {
                        return _success.apply(this, arguments);
                      }
                      return success;
                    }()
                  });
                }
              case 2:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2);
      }))();
    },
    // 上移图层 (在显示列表中上移)
    moveLayerUp: function moveLayerUp(displayIndex) {
      var _this3 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        var currentIndex, targetIndex, temp;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                if (!(displayIndex > 0)) {
                  _context3.next = 10;
                  break;
                }
                // 计算实际数组中的索引
                // displayIndex = 0 对应 designImages[designImages.length - 1]
                // displayIndex = 1 对应 designImages[designImages.length - 2]
                currentIndex = _this3.designImages.length - 1 - displayIndex;
                targetIndex = _this3.designImages.length - displayIndex; // 上移一位
                // 在实际数组中交换位置 (相当于在显示列表中向上移动)
                temp = _this3.designImages[currentIndex];
                _this3.designImages.splice(currentIndex, 1);
                _this3.designImages.splice(targetIndex, 0, temp);

                // 等待Vue更新计算属性，然后重新分配zIndex
                _context3.next = 8;
                return _this3.$nextTick();
              case 8:
                _this3.updateZIndexByDisplayOrder();
                _this3.drawAllImages();
              case 10:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3);
      }))();
    },
    // 下移图层 (在显示列表中下移)
    moveLayerDown: function moveLayerDown(displayIndex) {
      var _this4 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var currentIndex, targetIndex, temp;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                if (!(displayIndex < _this4.designImages.length - 1)) {
                  _context4.next = 10;
                  break;
                }
                // 计算实际数组中的索引
                currentIndex = _this4.designImages.length - 1 - displayIndex;
                targetIndex = _this4.designImages.length - 2 - displayIndex; // 下移一位
                // 在实际数组中交换位置 (相当于在显示列表中向下移动)
                temp = _this4.designImages[currentIndex];
                _this4.designImages.splice(currentIndex, 1);
                _this4.designImages.splice(targetIndex, 0, temp);

                // 等待Vue更新计算属性，然后重新分配zIndex
                _context4.next = 8;
                return _this4.$nextTick();
              case 8:
                _this4.updateZIndexByDisplayOrder();
                _this4.drawAllImages();
              case 10:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4);
      }))();
    },
    // 根据图层显示顺序重新分配zIndex
    updateZIndexByDisplayOrder: function updateZIndexByDisplayOrder() {
      var _this5 = this;
      this.designImages.forEach(function (image, realIndex) {
        var displayIndex = _this5.designImages.length - 1 - realIndex;
        image.zIndex = _this5.designImages.length - displayIndex; // displayIndex越小，zIndex越大
      });
    },
    // 选择预设图案
    selectPattern: function selectPattern(url) {
      this.addImageToCanvas(url, '预设图案');
    },
    // 保存草稿
    saveDraft: function saveDraft() {
      var draftData = {
        color: this.selectedColor,
        designs: this.designImages,
        selectedImageId: this.selectedImageId,
        timestamp: Date.now()
      };
      uni.setStorageSync('diy_draft', draftData);
      uni.showToast({
        title: '草稿已保存',
        icon: 'success'
      });
    },
    // 加入购物车
    addToCart: function addToCart() {
      if (this.designImages.length === 0) {
        uni.showToast({
          title: '请先添加图案',
          icon: 'none'
        });
        return;
      }
      uni.showModal({
        title: '定制确认',
        content: "\u676F\u8EAB\u989C\u8272\uFF1A".concat(this.getColorName(), "\n\u5DF2\u6DFB\u52A0 ").concat(this.designImages.length, " \u5F20\u56FE\u6848\n\n\u662F\u5426\u52A0\u5165\u8D2D\u7269\u8F66\uFF1F"),
        confirmText: '加入购物车',
        success: function success(res) {
          if (res.confirm) {
            // 这里实现加入购物车逻辑
            uni.showToast({
              title: '已加入购物车',
              icon: 'success'
            });
            setTimeout(function () {
              uni.switchTab({
                url: '/pages/user/user'
              });
            }, 1500);
          }
        }
      });
    },
    // 获取颜色名称
    getColorName: function getColorName() {
      var _this6 = this;
      var color = this.colorOptions.find(function (c) {
        return c.value === _this6.selectedColor;
      });
      return color ? color.name : '自定义';
    },
    // 加载草稿
    loadDraft: function loadDraft() {
      var _this7 = this;
      try {
        var draft = uni.getStorageSync('diy_draft');
        if (draft) {
          this.selectedColor = draft.color || '#FFFFFF';
          this.designImages = draft.designs || [];
          this.selectedImageId = draft.selectedImageId || null;
          // 重新绘制所有图片
          if (this.designImages.length > 0) {
            setTimeout(function () {
              _this7.drawAllImages();
            }, 100);
          }
        }
      } catch (e) {
        console.error('加载草稿失败', e);
      }
    },
    // 添加图片到Canvas
    addImageToCanvas: function addImageToCanvas(url) {
      var _arguments = arguments,
        _this8 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        var source, imageId, newImage;
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                source = _arguments.length > 1 && _arguments[1] !== undefined ? _arguments[1] : '上传';
                _context5.next = 3;
                return _this8.ensureCanvasSize();
              case 3:
                imageId = _this8.nextImageId++;
                newImage = {
                  id: imageId,
                  url: url,
                  transform: {
                    x: _this8.canvasWidth / 2,
                    // 默认居中
                    y: _this8.canvasHeight / 2,
                    width: Math.min(200, _this8.canvasWidth * 0.3),
                    // 自适应尺寸，不超过canvas的30%
                    height: Math.min(200, _this8.canvasHeight * 0.3),
                    rotation: 0,
                    scale: 1
                  },
                  zIndex: 0,
                  // 临时zIndex，稍后会重新分配
                  source: source
                };
                _this8.designImages.push(newImage);
                _this8.selectedImageId = imageId;

                // 等待Vue更新计算属性，然后重新分配zIndex
                _context5.next = 9;
                return _this8.$nextTick();
              case 9:
                _this8.updateZIndexByDisplayOrder();
                _this8.drawAllImages();
                uni.showToast({
                  title: "".concat(source, "\u6210\u529F"),
                  icon: 'success'
                });
              case 12:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5);
      }))();
    },
    // 确保Canvas尺寸已正确初始化
    ensureCanvasSize: function ensureCanvasSize() {
      var _this9 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6() {
        var success, systemInfo, screenWidth, canvasSize;
        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.next = 2;
                return _this9.updateCanvasActualSize();
              case 2:
                success = _context6.sent;
                // 如果获取失败，使用默认值
                if (!success && (!_this9.canvasWidth || _this9.canvasWidth === 600 || _this9.canvasWidth === 345)) {
                  systemInfo = uni.getSystemInfoSync();
                  screenWidth = systemInfo.windowWidth;
                  canvasSize = Math.floor(screenWidth * 0.8);
                  _this9.canvasWidth = canvasSize;
                  _this9.canvasHeight = canvasSize;
                  if (!_this9.pixelRatio) {
                    _this9.pixelRatio = systemInfo.pixelRatio || 2;
                  }
                  _this9.canvasPixelWidth = canvasSize * _this9.pixelRatio;
                  _this9.canvasPixelHeight = canvasSize * _this9.pixelRatio;
                  console.log('Canvas尺寸使用默认值:', _this9.canvasWidth, 'x', _this9.canvasHeight, '像素尺寸:', _this9.canvasPixelWidth, 'x', _this9.canvasPixelHeight);
                }
              case 4:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6);
      }))();
    },
    // 绘制所有图片（按zIndex排序）
    drawAllImages: function drawAllImages() {
      var _this10 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7() {
        var ctx, sortedImages, _iterator, _step, image, _image$transform, x, y, width, height, rotation, pixelX, pixelY, pixelWidth, pixelHeight;
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                if (!(_this10.designImages.length === 0)) {
                  _context7.next = 2;
                  break;
                }
                return _context7.abrupt("return");
              case 2:
                try {
                  ctx = uni.createCanvasContext('design-canvas', _this10); // 清除画布（使用像素尺寸）
                  ctx.clearRect(0, 0, _this10.canvasPixelWidth, _this10.canvasPixelHeight);

                  // 按zIndex排序绘制图片
                  sortedImages = (0, _toConsumableArray2.default)(_this10.designImages).sort(function (a, b) {
                    return a.zIndex - b.zIndex;
                  });
                  _iterator = _createForOfIteratorHelper(sortedImages);
                  try {
                    for (_iterator.s(); !(_step = _iterator.n()).done;) {
                      image = _step.value;
                      _image$transform = image.transform, x = _image$transform.x, y = _image$transform.y, width = _image$transform.width, height = _image$transform.height, rotation = _image$transform.rotation; // 将逻辑坐标转换为像素坐标
                      pixelX = x * _this10.pixelRatio;
                      pixelY = y * _this10.pixelRatio;
                      pixelWidth = width * _this10.pixelRatio;
                      pixelHeight = height * _this10.pixelRatio; // 保存状态
                      ctx.save();

                      // 移动到图片中心（使用像素坐标）
                      ctx.translate(pixelX, pixelY);
                      ctx.rotate(rotation * Math.PI / 180);

                      // 绘制图片（使用像素尺寸）
                      ctx.drawImage(image.url, -pixelWidth / 2, -pixelHeight / 2, pixelWidth, pixelHeight);

                      // 如果是选中的图片，绘制选中边框（使用像素坐标）
                      if (image.id === _this10.selectedImageId) {
                        _this10.drawSelectionBorder(ctx, -pixelWidth / 2, -pixelHeight / 2, pixelWidth, pixelHeight);
                      }

                      // 恢复状态
                      ctx.restore();
                    }

                    // 执行绘制
                  } catch (err) {
                    _iterator.e(err);
                  } finally {
                    _iterator.f();
                  }
                  ctx.draw();
                } catch (e) {
                  console.error('Canvas绘制失败', e);
                }
              case 3:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7);
      }))();
    },
    // 绘制选中边框
    drawSelectionBorder: function drawSelectionBorder(ctx, x, y, width, height) {
      // 设置边框样式
      ctx.strokeStyle = '#D9BDA6'; // 主色调
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 4]); // 虚线样式

      // 绘制边框
      ctx.strokeRect(x - 5, y - 5, width + 10, height + 10);

      // 绘制四个角的方块
      var cornerSize = 8;
      var cornerOffset = 5;

      // 左上角
      ctx.fillStyle = '#D9BDA6';
      ctx.fillRect(x - cornerSize - cornerOffset, y - cornerSize - cornerOffset, cornerSize, cornerSize);

      // 右上角
      ctx.fillRect(x + width + cornerOffset, y - cornerSize - cornerOffset, cornerSize, cornerSize);

      // 左下角
      ctx.fillRect(x - cornerSize - cornerOffset, y + height + cornerOffset, cornerSize, cornerSize);

      // 右下角
      ctx.fillRect(x + width + cornerOffset, y + height + cornerOffset, cornerSize, cornerSize);

      // 重置虚线样式
      ctx.setLineDash([]);
    },
    // Canvas触摸开始
    onCanvasTouchStart: function onCanvasTouchStart(e) {
      var touches = e.touches;

      // 触摸坐标是相对于Canvas元素的CSS坐标
      // 需要转换为逻辑坐标（除以像素比），因为transform存储的是逻辑坐标
      this.touchStart = {
        x: touches[0].x / this.pixelRatio,
        y: touches[0].y / this.pixelRatio
      };
      if (touches.length === 1) {
        // 检查是否点击了某个图片
        var touch = this.touchStart;
        var clickedImage = this.getImageAtPosition(touch.x, touch.y);
        if (clickedImage) {
          // 如果点击了图片，选择该图片
          this.selectImage(clickedImage.id);
          this.isDragging = true;
        } else {
          // 如果没有点击到图片，取消选择
          this.selectedImageId = null;
          this.drawAllImages();
          this.isDragging = false;
        }
      } else if (touches.length === 2) {
        this.isScaling = true;
        this.lastDistance = this.getDistance(touches[0], touches[1]);
        this.lastRotation = this.getRotation(touches[0], touches[1]);
      }
    },
    // 获取指定位置的图片
    getImageAtPosition: function getImageAtPosition(x, y) {
      // 从上层到底层遍历图片（反向zIndex顺序）
      var sortedImages = (0, _toConsumableArray2.default)(this.designImages).sort(function (a, b) {
        return b.zIndex - a.zIndex;
      });
      var _iterator2 = _createForOfIteratorHelper(sortedImages),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var image = _step2.value;
          var _image$transform2 = image.transform,
            imgX = _image$transform2.x,
            imgY = _image$transform2.y,
            width = _image$transform2.width,
            height = _image$transform2.height,
            rotation = _image$transform2.rotation;

          // 计算图片的边界框（考虑旋转）
          var halfWidth = width / 2;
          var halfHeight = height / 2;

          // 简化的碰撞检测（不考虑旋转）
          if (x >= imgX - halfWidth && x <= imgX + halfWidth && y >= imgY - halfHeight && y <= imgY + halfHeight) {
            return image;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return null;
    },
    // Canvas触摸移动
    onCanvasTouchMove: function onCanvasTouchMove(e) {
      var _this11 = this;
      if (!this.selectedImageId) return;
      var touches = e.touches;
      var selectedImage = this.designImages.find(function (img) {
        return img.id === _this11.selectedImageId;
      });
      if (!selectedImage) return;
      if (this.isDragging && touches.length === 1) {
        // 单指拖拽
        // 将触摸坐标转换为逻辑坐标（除以像素比）
        var touch = {
          x: touches[0].x / this.pixelRatio,
          y: touches[0].y / this.pixelRatio
        };
        var deltaX = touch.x - this.touchStart.x;
        var deltaY = touch.y - this.touchStart.y;
        selectedImage.transform.x += deltaX;
        selectedImage.transform.y += deltaY;
        this.touchStart = touch;
        this.drawAllImages();
      } else if (this.isScaling && touches.length === 2) {
        // 双指缩放和旋转
        var distance = this.getDistance(touches[0], touches[1]);
        var rotation = this.getRotation(touches[0], touches[1]);
        var scaleChange = distance / this.lastDistance;
        selectedImage.transform.scale *= scaleChange;
        selectedImage.transform.width *= scaleChange;
        selectedImage.transform.height *= scaleChange;
        selectedImage.transform.rotation += (rotation - this.lastRotation) * 180 / Math.PI;
        this.lastDistance = distance;
        this.lastRotation = rotation;
        this.drawAllImages();
      }
    },
    // Canvas触摸结束
    onCanvasTouchEnd: function onCanvasTouchEnd(e) {
      this.isDragging = false;
      this.isScaling = false;
      this.isRotating = false;
    },
    // 获取两点距离
    getDistance: function getDistance(p1, p2) {
      return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    },
    // 获取两点旋转角度
    getRotation: function getRotation(p1, p2) {
      return Math.atan2(p2.y - p1.y, p2.x - p1.x);
    },
    // 放大
    zoomIn: function zoomIn() {
      var _this12 = this;
      if (!this.selectedImageId) return;
      var selectedImage = this.designImages.find(function (img) {
        return img.id === _this12.selectedImageId;
      });
      if (selectedImage) {
        selectedImage.transform.scale *= 1.2;
        selectedImage.transform.width *= 1.2;
        selectedImage.transform.height *= 1.2;
        this.drawAllImages();
      }
    },
    // 缩小
    zoomOut: function zoomOut() {
      var _this13 = this;
      if (!this.selectedImageId) return;
      var selectedImage = this.designImages.find(function (img) {
        return img.id === _this13.selectedImageId;
      });
      if (selectedImage) {
        selectedImage.transform.scale *= 0.8;
        selectedImage.transform.width *= 0.8;
        selectedImage.transform.height *= 0.8;
        this.drawAllImages();
      }
    },
    // 旋转
    rotate: function rotate() {
      var _this14 = this;
      if (!this.selectedImageId) return;
      var selectedImage = this.designImages.find(function (img) {
        return img.id === _this14.selectedImageId;
      });
      if (selectedImage) {
        selectedImage.transform.rotation += 45;
        this.drawAllImages();
      }
    },
    // 重置变换
    resetTransform: function resetTransform() {
      var _this15 = this;
      if (!this.selectedImageId) return;
      var selectedImage = this.designImages.find(function (img) {
        return img.id === _this15.selectedImageId;
      });
      if (selectedImage) {
        selectedImage.transform = {
          x: this.canvasWidth / 2,
          y: this.canvasHeight / 2,
          width: Math.min(200, this.canvasWidth * 0.3),
          height: Math.min(200, this.canvasHeight * 0.3),
          rotation: 0,
          scale: 1
        };
        this.drawAllImages();
      }
    }
  },
  onLoad: function onLoad() {
    console.log('DIY页面 onLoad 被调用');
    // 初始化Canvas尺寸
    this.initCanvasSize();
    // 加载之前的草稿
    this.loadDraft();
  },
  // 初始化Canvas尺寸
  initCanvasSize: function initCanvasSize() {
    var _this16 = this;
    // 获取系统信息来计算合适的Canvas尺寸
    var systemInfo = uni.getSystemInfoSync();
    this.pixelRatio = systemInfo.pixelRatio || 2; // 保存像素比

    // 设置Canvas逻辑尺寸为屏幕宽度的80%，保持正方形
    var screenWidth = systemInfo.windowWidth;
    var canvasSize = Math.floor(screenWidth * 0.8); // 80%屏幕宽度

    // Canvas的逻辑尺寸（CSS显示尺寸）
    this.canvasWidth = canvasSize;
    this.canvasHeight = canvasSize;

    // Canvas的像素尺寸（用于width/height属性）
    this.canvasPixelWidth = canvasSize * this.pixelRatio;
    this.canvasPixelHeight = canvasSize * this.pixelRatio;
    console.log('Canvas尺寸初始化:', this.canvasWidth, 'x', this.canvasHeight, '像素尺寸:', this.canvasPixelWidth, 'x', this.canvasPixelHeight, '像素比:', this.pixelRatio);

    // 延迟获取Canvas的实际尺寸（使用重试机制）
    setTimeout( /*#__PURE__*/(0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee9() {
      var success;
      return _regenerator.default.wrap(function _callee9$(_context9) {
        while (1) {
          switch (_context9.prev = _context9.next) {
            case 0:
              _context9.next = 2;
              return _this16.updateCanvasActualSize();
            case 2:
              success = _context9.sent;
              if (!success) {
                // 如果第一次失败，再试一次
                setTimeout( /*#__PURE__*/(0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee8() {
                  return _regenerator.default.wrap(function _callee8$(_context8) {
                    while (1) {
                      switch (_context8.prev = _context8.next) {
                        case 0:
                          _context8.next = 2;
                          return _this16.updateCanvasActualSize();
                        case 2:
                        case "end":
                          return _context8.stop();
                      }
                    }
                  }, _callee8);
                })), 200);
              }
            case 4:
            case "end":
              return _context9.stop();
          }
        }
      }, _callee9);
    })), 300);
  },
  // 更新Canvas实际尺寸
  updateCanvasActualSize: function updateCanvasActualSize() {
    var _this17 = this;
    return new Promise(function (resolve) {
      try {
        var query = uni.createSelectorQuery().in(_this17);
        query.select('.design-canvas').boundingClientRect(function (data) {
          if (data && data.width > 0 && data.height > 0) {
            // 获取Canvas元素的CSS显示尺寸
            var cssWidth = data.width;
            var cssHeight = data.height;

            // 更新逻辑尺寸（CSS显示尺寸）
            _this17.canvasWidth = Math.floor(cssWidth);
            _this17.canvasHeight = Math.floor(cssHeight);

            // 更新像素尺寸（用于width/height属性）
            if (!_this17.pixelRatio) {
              var systemInfo = uni.getSystemInfoSync();
              _this17.pixelRatio = systemInfo.pixelRatio || 2;
            }
            _this17.canvasPixelWidth = Math.floor(cssWidth * _this17.pixelRatio);
            _this17.canvasPixelHeight = Math.floor(cssHeight * _this17.pixelRatio);
            console.log('Canvas尺寸已更新:', _this17.canvasWidth, 'x', _this17.canvasHeight, '像素尺寸:', _this17.canvasPixelWidth, 'x', _this17.canvasPixelHeight, '像素比:', _this17.pixelRatio);

            // 如果尺寸发生变化，重新绘制
            if (_this17.designImages.length > 0) {
              _this17.drawAllImages();
            }
            resolve(true);
          } else {
            console.warn('Canvas尺寸获取失败，数据:', data);
            resolve(false);
          }
        }).exec();
      } catch (e) {
        console.error('获取Canvas尺寸失败:', e);
        resolve(false);
      }
    });
  },
  onShow: function onShow() {
    var _this18 = this;
    console.log('DIY页面 onShow 被调用');
    // 页面显示时，确保Canvas尺寸正确
    this.$nextTick(function () {
      setTimeout(function () {
        _this18.updateCanvasActualSize();
      }, 100);
    });
  },
  mounted: function mounted() {
    var _this19 = this;
    console.log('DIY页面 mounted 被调用');
    // DOM渲染完成后，更新Canvas实际尺寸（使用重试机制）
    this.$nextTick(function () {
      // 多次尝试获取Canvas尺寸，确保获取成功
      var tryUpdateSize = function tryUpdateSize() {
        var retryCount = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        setTimeout( /*#__PURE__*/(0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee10() {
          var success;
          return _regenerator.default.wrap(function _callee10$(_context10) {
            while (1) {
              switch (_context10.prev = _context10.next) {
                case 0:
                  _context10.next = 2;
                  return _this19.updateCanvasActualSize();
                case 2:
                  success = _context10.sent;
                  if (!success && retryCount < 3) {
                    // 如果失败且未超过重试次数，继续重试
                    console.log("Canvas\u5C3A\u5BF8\u66F4\u65B0\u5931\u8D25\uFF0C\u91CD\u8BD5 ".concat(retryCount + 1, "/3"));
                    tryUpdateSize(retryCount + 1);
                  } else if (!success) {
                    console.error('Canvas尺寸更新失败，已达到最大重试次数');
                  }
                case 4:
                case "end":
                  return _context10.stop();
              }
            }
          }, _callee10);
        })), 200 + retryCount * 100); // 每次重试增加延迟
      };

      tryUpdateSize();
    });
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