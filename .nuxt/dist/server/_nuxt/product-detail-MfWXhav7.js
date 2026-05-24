import { _ as __nuxt_component_0 } from "./nuxt-link-B1knuO74.js";
import { defineComponent, ref, computed, withAsyncContext, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrRenderList } from "vue/server-renderer";
import "C:/MOT4/testuiStitch/node_modules/hookable/dist/index.mjs";
import { d as useRoute } from "../server.mjs";
import { u as useFetch } from "./fetch-CMswbWMu.js";
import "C:/MOT4/testuiStitch/node_modules/klona/dist/index.mjs";
import "#internal/nuxt/paths";
import "C:/MOT4/testuiStitch/node_modules/defu/dist/defu.mjs";
import "C:/MOT4/testuiStitch/node_modules/ufo/dist/index.mjs";
import "C:/MOT4/testuiStitch/node_modules/ofetch/dist/node.mjs";
import "C:/MOT4/testuiStitch/node_modules/unctx/dist/index.mjs";
import "C:/MOT4/testuiStitch/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/MOT4/testuiStitch/node_modules/ohash/dist/index.mjs";
import "@vue/shared";
import "C:/MOT4/testuiStitch/node_modules/perfect-debounce/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "product-detail",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const defaultProduct = {
      id: "1",
      name: "เซทิริซีน 10 มก.",
      subtitle: "14 เม็ด • ยาแก้แพ้",
      price: 8.5,
      inStock: true,
      isOriginal: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRC_vptqZWYz68Tykan0bbdlEiA12rs_cqviprDhcqD6FyonaTy_wETsakTKISylpbiJ2YQp4WrKP5PKSoSic57yuXTbUiIY2UlDfy9QHpb8TfcKKwxayKGXbj8C87fz5Vs6GIrwPN0MCqK_sx79a7FMa3T-M3tji9fSbPvLCvekmY5SwChFdrl2GtXWu4dosRL_lVE3taBpbpv2yEBmLmYSUxFBWbaeH94tLQnML6gm2t30T_bNLjv0D5n58SMsa3whoVeNf8zj4"
    };
    const defaultInsight = {
      title: "แนะนำสำหรับผู้ใช้ C004",
      description: "จากข้อมูลส่วนตัวของคุณ เซทิริซีน 10 มก. เป็นทางเลือกที่เหมาะสมมากครับ สามารถจัดการอาการภูมิแพ้ตามฤดูกาลของคุณได้อย่างมีประสิทธิภาพ และได้รับการตรวจสอบทางการแพทย์แล้วว่าปลอดภัยสำหรับผู้ป่วยที่มีอาการปวดข้อในปัจจุบัน ซึ่งต่างจากยาแก้แพ้ทางเลือกอื่นๆ ที่อาจมีปฏิกิริยากับยากลุ่ม NSAID ครับ"
    };
    const isAccordionOpen = ref(true);
    const defaultRelatedProducts = [
      {
        id: "r1",
        name: "Saline Nasal Spray",
        description: "Isotonic decongestant",
        price: 5.99,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfoQQo7wexikMba6PiV1um9yFvRm7tJc0wZTtMW8B0EW1B7M2yxTMDT5zvi8dvdSkB7opK77qcUv7dHyzu0xzqWAJEHMiWsYDvcaVPweJK18jhUIN0N3N8jNKLBBDDJfUQZyCH7Zb7wuQXHmumCKqgqiQ_J8impZ47v3sbRlp08Kld0jpEmp3aQx6K7SZaLl7dJqxPpOqDijMjUNyVVDgJvM-DDOgxqQb8g9L0tFD9Yli7QRna8y-5gqSg_TyzxICwigFf-ZFJglM"
      }
    ];
    const route = useRoute();
    const productId = computed(() => typeof route.query.id === "string" ? route.query.id : "");
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/product-detail", {
      query: computed(() => productId.value ? { id: productId.value } : {})
    })), __temp = await __temp, __restore(), __temp);
    const product = computed(() => data.value?.product || defaultProduct);
    const insight = computed(() => data.value?.insight || defaultInsight);
    const relatedProducts = computed(() => data.value?.relatedProducts || defaultRelatedProducts);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 overflow-y-auto" }, _attrs))}><div class="flex items-center gap-xs text-on-surface-variant font-label-sm text-label-sm mb-md">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "hover:text-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`ร้านยา`);
          } else {
            return [
              createTextVNode("ร้านยา")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="material-symbols-outlined text-[16px]">chevron_right</span><span class="hover:text-primary cursor-pointer">บรรเทาภูมิแพ้</span><span class="material-symbols-outlined text-[16px]">chevron_right</span><span class="text-on-surface">${ssrInterpolate(product.value.name)}</span></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-md md:gap-lg"><div class="lg:col-span-5 flex flex-col gap-md"><div class="bg-surface-container-lowest rounded-xl border border-outline-variant p-md flex items-center justify-center aspect-square relative overflow-hidden soft-medical-shadow group"><img${ssrRenderAttr("alt", product.value.name)} class="object-contain w-full h-full max-w-[80%] max-h-[80%] transition-transform duration-500 group-hover:scale-105"${ssrRenderAttr("src", product.value.image)}>`);
      if (product.value.isOriginal) {
        _push(`<div class="absolute top-sm left-sm bg-surface-container text-primary font-label-sm text-label-sm px-sm py-xs rounded-full flex items-center gap-xs border border-primary-fixed"><span class="material-symbols-outlined text-[14px]">verified</span> ของแท้ </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex flex-col gap-sm"><div class="flex justify-between items-end"><div><h1 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">${ssrInterpolate(product.value.name)}</h1><p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">${ssrInterpolate(product.value.subtitle)}</p></div><div class="text-right"><span class="font-headline-md text-headline-md text-primary">$${ssrInterpolate(product.value.price.toFixed(2))}</span></div></div><div class="flex items-center gap-sm mt-sm">`);
      if (product.value.inStock) {
        _push(`<span class="flex items-center gap-xs text-secondary font-label-sm text-label-sm bg-secondary-container/30 px-sm py-xs rounded-full border border-secondary/20"><span class="material-symbols-outlined text-[16px]">inventory_2</span> มีสินค้า </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex gap-sm mt-md"><button class="flex-1 bg-primary text-on-primary font-label-md text-label-md py-sm px-md rounded-lg flex items-center justify-center gap-sm hover:bg-on-primary-fixed-variant transition-colors min-h-[48px]"><span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span> เพิ่มลงในตะกร้า </button><button class="bg-surface-container-lowest text-primary border border-primary font-label-md text-label-md p-sm rounded-lg flex items-center justify-center hover:bg-surface-container-low transition-colors min-h-[48px] w-[48px]"><span class="material-symbols-outlined" data-icon="favorite_border">favorite_border</span></button></div></div></div><div class="lg:col-span-7 flex flex-col gap-md"><div class="bg-surface-container-lowest border border-primary/20 rounded-xl p-md soft-medical-shadow relative overflow-hidden"><div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-fixed/30 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div><div class="flex items-start gap-md relative z-10"><div class="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0"><span class="material-symbols-outlined text-primary text-[24px]">smart_toy</span></div><div><h3 class="font-label-md text-label-md text-primary uppercase tracking-wider mb-xs flex items-center gap-xs"><span class="material-symbols-outlined text-[16px]">psychology</span> ข้อมูลเชิงลึกทางการแพทย์โดย AI </h3><h4 class="font-headline-md text-headline-md text-on-surface mb-sm">${ssrInterpolate(insight.value.title)}</h4><p class="font-body-md text-body-md text-on-surface-variant">${ssrInterpolate(insight.value.description)}</p></div></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-md"><div class="bg-surface-container-lowest border border-outline-variant border-t-4 border-t-primary rounded-xl p-md"><div class="flex items-center gap-sm mb-sm text-primary"><span class="material-symbols-outlined">schedule</span><h3 class="font-label-md text-label-md">ปริมาณและวิธีใช้</h3></div><p class="font-body-md text-body-md text-on-surface">ทานวันละ 1 เม็ด พร้อมอาหารหรือไม่ก็ได้ ห้ามเคี้ยวหรือบด ทานพร้อมน้ำสะอาด</p></div><div class="bg-surface-container-lowest border border-outline-variant border-t-4 border-t-error rounded-xl p-md relative overflow-hidden"><div class="absolute -right-4 -top-4 text-error/5 rotate-12"><span class="material-symbols-outlined text-[100px]">warning</span></div><div class="flex items-center gap-sm mb-sm text-error relative z-10"><span class="material-symbols-outlined filled-icon">warning</span><h3 class="font-label-md text-label-md">คำเตือนทางการแพทย์</h3></div><p class="font-body-md text-body-md text-on-surface relative z-10">อาจทำให้เกิดอาการง่วงซึมในบางราย ควรหลีกเลี่ยงเครื่องดื่มแอลกอฮอล์และไม่ควรขับขี่ยานพาหนะหรือทำงานกับเครื่องจักรกลหนักจนกว่าจะทราบว่ายานี้มีผลต่อคุณอย่างไร</p></div></div><div class="bg-surface-container-lowest border border-outline-variant rounded-xl divide-y divide-outline-variant mt-sm"><div class="p-md"><div class="flex justify-between items-center cursor-pointer group"><h3 class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">รายละเอียดสินค้า</h3><span class="${ssrRenderClass([isAccordionOpen.value ? "rotate-180" : "", "material-symbols-outlined text-on-surface-variant transition-transform duration-300"])}">expand_more</span></div><div class="mt-sm font-body-sm text-body-sm text-on-surface-variant transition-all" style="${ssrRenderStyle(isAccordionOpen.value ? null : { display: "none" })}"> เซทิริซีนเป็นยาแก้แพ้ที่ใช้บรรเทาอาการภูมิแพ้ เช่น น้ำตาไหล น้ำมูกไหล คันตา/จมูก จาม และผื่นคัน ทำงานโดยการยับยั้งสารฮิสตามีนตามธรรมชาติที่ร่างกายสร้างขึ้นระหว่างปฏิกิริยาภูมิแพ้ </div></div></div></div></div><div class="mt-xl"><h2 class="font-headline-md text-headline-md text-on-surface mb-md">สินค้าที่มักซื้อร่วมกัน</h2><div class="flex gap-md overflow-x-auto pb-sm snap-x"><!--[-->`);
      ssrRenderList(relatedProducts.value, (rel) => {
        _push(`<div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-md min-w-[240px] flex-shrink-0 snap-start flex flex-col hover:border-primary/50 transition-colors cursor-pointer group"><div class="aspect-square bg-surface rounded-lg mb-md flex items-center justify-center p-sm"><img${ssrRenderAttr("alt", rel.name)} class="object-contain w-full h-full group-hover:scale-105 transition-transform"${ssrRenderAttr("src", rel.image)}></div><h3 class="font-label-md text-label-md text-on-surface mb-xs">${ssrInterpolate(rel.name)}</h3><p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">${ssrInterpolate(rel.description)}</p><div class="flex justify-between items-center mt-md pt-sm border-t border-outline-variant"><span class="font-headline-md text-headline-md text-on-surface">$${ssrInterpolate(rel.price.toFixed(2))}</span><button class="text-primary hover:bg-surface-container-low p-sm rounded-full transition-colors"><span class="material-symbols-outlined" data-icon="add_circle">add_circle</span></button></div></div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/product-detail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=product-detail-MfWXhav7.js.map
