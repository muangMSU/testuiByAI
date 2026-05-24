import { _ as __nuxt_component_0 } from "./nuxt-link-B1knuO74.js";
import { defineComponent, withAsyncContext, computed, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import "C:/MOT4/testuiStitch/node_modules/hookable/dist/index.mjs";
import "../server.mjs";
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
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const defaultProfile = {
      id: "#88492",
      name: "Eleanor R.",
      age: 68,
      gender: "หญิง",
      bloodType: "A+",
      conditions: ["ปวดข้อ", "กระดูกพรุนระยะเริ่มต้น"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfbxvb_Ix1P9WsskEKqV3F6wITu3Gp6MIzf3Zt_amZOq-tGnX8F1rJDlUwddS7_KdzGMsD0BISnSNtMmdvnfIibGSK5U0ZgVxCkVRxzpgTP12eKcZOYkdh52jW0695-c2lQfxxd-iA4vMkyv8r6zhde3uakeXnaBboV5Cr-VucGNZ4HlgOCBOsHsgYkZTpbto8P9al7MF2yxXTiaZEzo2r2Zx0uBzjQ2zntdGgDM_Cs6sh3YQIVdif_xEWrKpRwr-yv56skTa6iGw"
    };
    const defaultDelivery = {
      orderId: "#ORD-2023-89",
      statusStr: "จัดส่งแล้ว",
      eta: "พรุ่งนี้ ภายใน 20:00 น."
    };
    const defaultOrderHistory = [
      {
        id: "1",
        title: "แคลเซียมและวิตามินดีเสริม",
        subtitle: "Oct 12, 2023 • Order #ORD-2023-89",
        date: "Oct 12, 2023",
        priceStr: "$45.00",
        statusStr: "อยู่ระหว่างจัดส่ง",
        icon: "medication"
      },
      {
        id: "2",
        title: "ครีมทาบรรเทาอาการปวดข้อ",
        subtitle: "Sep 28, 2023 • Order #ORD-2023-64",
        date: "Sep 28, 2023",
        priceStr: "$28.50",
        statusStr: "ส่งมอบสำเร็จ",
        icon: "healing",
        isSuccess: true
      },
      {
        id: "3",
        title: "บริการตรวจสอบโปรไฟล์สุขภาพด้วย AI",
        subtitle: "Aug 15, 2023 • Service Fee",
        date: "Aug 15, 2023",
        priceStr: "$0.00 (ครอบคลุมโดยสวัสดิการ)",
        statusStr: "เสร็จสมบูรณ์",
        icon: "medical_information",
        isSuccess: true
      }
    ];
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/home")), __temp = await __temp, __restore(), __temp);
    const profile = computed(() => data.value?.profile || defaultProfile);
    const delivery = computed(() => data.value?.delivery || defaultDelivery);
    const orderHistory = computed(() => data.value?.orderHistory || defaultOrderHistory);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><header class="mb-lg flex flex-wrap items-start justify-between gap-sm"><div><h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-xs">สวัสดีตอนเช้า คุณเอเลนอร์</h2><p class="font-body-md text-body-md text-on-surface-variant">นี่คือภาพรวมสุขภาพของคุณในวันนี้</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/expiry-alerts",
        class: "inline-flex min-h-[44px] items-center gap-xs rounded-lg border border-error/40 bg-error-container px-md py-sm font-label-md text-label-md text-error hover:bg-error-container/80 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-symbols-outlined text-[18px]"${_scopeId}>warning</span> แจ้งเตือนสินค้าใกล้หมดอายุ `);
          } else {
            return [
              createVNode("span", { class: "material-symbols-outlined text-[18px]" }, "warning"),
              createTextVNode(" แจ้งเตือนสินค้าใกล้หมดอายุ ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</header><div class="grid grid-cols-1 md:grid-cols-12 gap-gutter"><section class="md:col-span-4 lg:col-span-3 flex flex-col gap-md"><div class="bg-surface rounded-xl border-t-4 border-primary border-x border-b border-x-surface-container-low border-b-surface-container-low p-md shadow-medical-soft relative"><div class="flex items-center gap-md mb-md"><img${ssrRenderAttr("alt", profile.value.name)} class="w-16 h-16 rounded-full border-2 border-surface-container-high object-cover"${ssrRenderAttr("src", profile.value.image)}><div><h3 class="font-headline-md text-headline-md text-on-surface">${ssrInterpolate(profile.value.name)}</h3><p class="font-body-sm text-body-sm text-on-surface-variant">รหัสผู้ป่วย: ${ssrInterpolate(profile.value.id)}</p></div></div><div class="space-y-sm mb-md border-t border-surface-container-high pt-md"><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">อายุ</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.age)}</span></div><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">เพศ</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.gender)}</span></div><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">กรุ๊ปเลือด</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.bloodType)}</span></div></div><div class="border-t border-surface-container-high pt-md"><h4 class="font-label-md text-label-md text-primary mb-sm flex items-center gap-xs"><span class="material-symbols-outlined text-[18px]">monitor_heart</span> โรคประจำตัว </h4><div class="flex flex-wrap gap-xs"><!--[-->`);
      ssrRenderList(profile.value.conditions, (cond) => {
        _push(`<span class="px-sm py-xs bg-surface-container-low text-on-surface border border-surface-variant rounded-full font-label-sm text-label-sm">${ssrInterpolate(cond)}</span>`);
      });
      _push(`<!--]--></div></div><span class="absolute bottom-sm right-sm font-label-sm text-label-sm text-on-surface-variant">อัปเดต: วันนี้</span></div></section><section class="md:col-span-8 lg:col-span-9 flex flex-col gap-md"><div class="bg-surface rounded-xl border border-surface-container-high p-md shadow-medical-soft"><div class="flex justify-between items-start mb-md"><div><h3 class="font-headline-md text-headline-md text-primary flex items-center gap-sm"><span class="material-symbols-outlined">local_shipping</span> รายการที่กำลังจัดส่ง </h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">คำสั่งซื้อ ${ssrInterpolate(delivery.value.orderId)}</p></div><span class="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full font-label-sm text-label-sm font-bold flex items-center gap-xs"><span class="material-symbols-outlined text-[14px]">check_circle</span> ${ssrInterpolate(delivery.value.statusStr)}</span></div><div class="relative pt-md pb-sm"><div class="absolute top-1/2 left-0 w-full h-[4px] bg-surface-container-high rounded-full -translate-y-1/2 z-0"></div><div class="absolute top-1/2 left-0 w-[66%] h-[4px] bg-secondary rounded-full -translate-y-1/2 z-0"></div><div class="relative z-10 flex justify-between items-center w-full px-xs"><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-secondary ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">สั่งซื้อแล้ว</span></div><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-secondary ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">ดำเนินการแล้ว</span></div><div class="flex flex-col items-center gap-xs"><div class="w-5 h-5 rounded-full bg-primary ring-4 ring-primary-fixed animate-pulse"></div><span class="font-label-sm text-label-sm text-primary font-bold absolute -bottom-6 whitespace-nowrap">อยู่ระหว่างจัดส่ง</span></div><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-surface-container-highest ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">ส่งมอบสำเร็จ</span></div></div></div><div class="mt-xl border-t border-surface-container-high pt-sm flex justify-between items-center"><p class="font-body-sm text-body-sm text-on-surface">คาดว่าจะได้รับสินค้า: <strong class="text-primary">${ssrInterpolate(delivery.value.eta)}</strong></p><button class="font-label-md text-label-md text-primary hover:underline">ติดตามพัสดุ</button></div></div><div class="bg-surface rounded-xl border border-surface-container-high overflow-hidden shadow-medical-soft"><div class="p-md border-b border-surface-container-high bg-surface-bright flex justify-between items-center"><h3 class="font-headline-md text-headline-md text-primary flex items-center gap-sm"><span class="material-symbols-outlined">receipt_long</span> คำสั่งซื้อล่าสุด </h3><button class="font-label-md text-label-md text-primary hover:underline">ดูทั้งหมด</button></div><div class="flex flex-col"><!--[-->`);
      ssrRenderList(orderHistory.value, (order) => {
        _push(`<div class="flex items-center justify-between p-md border-b border-surface-container-lowest hover:bg-surface-container-low transition-colors"><div class="flex items-center gap-md"><div class="w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary"><span class="material-symbols-outlined">${ssrInterpolate(order.icon)}</span></div><div><h4 class="font-label-md text-label-md text-on-surface">${ssrInterpolate(order.title)}</h4><p class="font-body-sm text-body-sm text-on-surface-variant">${ssrInterpolate(order.subtitle)}</p></div></div><div class="text-right"><p class="font-label-md text-label-md text-on-surface">${ssrInterpolate(order.priceStr)}</p><span class="${ssrRenderClass([order.isSuccess ? "text-on-surface-variant" : "text-secondary", "font-label-sm text-label-sm"])}">${ssrInterpolate(order.statusStr)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-BJVoAsu7.js.map
