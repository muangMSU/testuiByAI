import { defineComponent, ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ai-consultation",
  __ssrInlineRender: true,
  setup(__props) {
    const messages = ref([
      {
        id: "1",
        role: "ai",
        text: "\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35\u0E04\u0E38\u0E13\u0E40\u0E08\u0E19 \u0E1C\u0E21\u0E04\u0E37\u0E2D MedBot \u0E1C\u0E39\u0E49\u0E0A\u0E48\u0E27\u0E22\u0E2D\u0E31\u0E08\u0E09\u0E23\u0E34\u0E22\u0E30\u0E14\u0E49\u0E32\u0E19\u0E01\u0E32\u0E23\u0E23\u0E31\u0E01\u0E29\u0E32 \u0E27\u0E31\u0E19\u0E19\u0E35\u0E49\u0E21\u0E35\u0E2D\u0E30\u0E44\u0E23\u0E43\u0E2B\u0E49\u0E1C\u0E21\u0E0A\u0E48\u0E27\u0E22\u0E14\u0E39\u0E41\u0E25\u0E04\u0E38\u0E13\u0E44\u0E2B\u0E21\u0E04\u0E23\u0E31\u0E1A?"
      },
      {
        id: "2",
        role: "user",
        text: "\u0E0A\u0E48\u0E27\u0E07\u0E19\u0E35\u0E49\u0E09\u0E31\u0E19\u0E21\u0E35\u0E19\u0E49\u0E33\u0E21\u0E39\u0E01\u0E44\u0E2B\u0E25\u0E41\u0E25\u0E30\u0E04\u0E31\u0E19\u0E15\u0E32\u0E1A\u0E48\u0E2D\u0E22\u0E21\u0E32\u0E01\u0E40\u0E25\u0E22\u0E04\u0E48\u0E30 \u0E04\u0E27\u0E23\u0E17\u0E33\u0E22\u0E31\u0E07\u0E44\u0E07\u0E14\u0E35?"
      },
      {
        id: "3",
        role: "ai",
        text: "\u0E08\u0E32\u0E01\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13 \u0E14\u0E39\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E27\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19\u0E42\u0E23\u0E04\u0E20\u0E39\u0E21\u0E34\u0E41\u0E1E\u0E49\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E04\u0E23\u0E31\u0E1A \u0E1C\u0E21\u0E41\u0E19\u0E30\u0E19\u0E33\u0E43\u0E2B\u0E49\u0E17\u0E32\u0E19\u0E22\u0E32 Cetirizine 10mg \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0A\u0E48\u0E27\u0E22\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E19\u0E49\u0E33\u0E21\u0E39\u0E01\u0E44\u0E2B\u0E25\u0E41\u0E25\u0E30\u0E04\u0E31\u0E19\u0E15\u0E32\u0E04\u0E23\u0E31\u0E1A"
      }
    ]);
    const userText = ref("");
    ref(null);
    ref(null);
    const isSending = ref(false);
    const errorMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 flex flex-col h-[calc(100vh-64px)] lg:h-screen relative w-full bg-background pb-[80px] lg:pb-0" }, _attrs))}><header class="hidden lg:flex justify-between items-center px-md py-md border-b border-outline-variant bg-surface shrink-0"><div class="flex items-center gap-sm"><span class="material-symbols-outlined text-primary text-[28px]" style="${ssrRenderStyle({ "font-variation-settings": "'FILL' 1" })}">smart_toy</span><h2 class="font-headline-lg text-headline-lg text-primary font-bold">\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32</h2></div><div class="flex gap-sm"><button class="text-on-surface-variant p-sm hover:bg-surface-container-low rounded-full transition-colors" title="Export Chat"><span class="material-symbols-outlined">download</span></button><button class="text-on-surface-variant p-sm hover:bg-surface-container-low rounded-full transition-colors" title="End Consultation"><span class="material-symbols-outlined text-error">close</span></button></div></header><div class="flex-1 overflow-y-auto p-margin-mobile md:p-md lg:p-lg flex flex-col gap-md"><div class="text-center mb-md"><span class="inline-block bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant"> \u0E27\u0E31\u0E19\u0E19\u0E35\u0E49, 10:42 \u0E19. </span></div><!--[-->`);
      ssrRenderList(messages.value, (msg) => {
        _push(`<!--[-->`);
        if (msg.role === "ai") {
          _push(`<div class="flex gap-sm max-w-[85%] md:max-w-[70%]"><div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center shrink-0 shadow-sm border border-outline-variant"><span class="material-symbols-outlined text-primary text-[20px]" style="${ssrRenderStyle({ "font-variation-settings": "'FILL' 1" })}">smart_toy</span></div><div class="bg-surface-container-lowest border border-outline-variant text-on-surface p-sm md:p-md rounded-2xl rounded-tl-sm shadow-medical flex flex-col gap-xs"><p class="font-body-md text-body-md whitespace-pre-line">${ssrInterpolate(msg.text)}</p></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (msg.role === "user") {
          _push(`<div class="flex gap-sm max-w-[85%] md:max-w-[70%] self-end flex-row-reverse"><img alt="User" class="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLvmNVlgEo6JzMzXSgYAYkZx07C8Ep1xQxo3mh-nJobID4-ndmfV8-Vp36OgeXx4pidIVsKDBA-zaw6hVmvXm65TU9o8_I2O-s6wlcco1ozuefc8hu3qmyfL7ViI9_I08BScOnJOtCTivtP9dnukcxrKPT3NpjUCsUOryFi7fDvE1BTgEvhB_bZNwbEfeNZr1d9Uvi3bsgVoAQl2me5PIpFr8azPyq6GAUpzQDq863Z5FqrHpZmaxfIEg1fBBvUOBWAtgSzT6CUeE"><div class="bg-tertiary text-on-tertiary p-sm md:p-md rounded-2xl rounded-tr-sm shadow-md flex flex-col gap-xs"><p class="font-body-md text-body-md whitespace-pre-line">${ssrInterpolate(msg.text)}</p></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]-->`);
      if (isSending.value) {
        _push(`<div class="flex gap-sm max-w-[85%] md:max-w-[70%]"><div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center shrink-0 shadow-sm border border-outline-variant"><span class="material-symbols-outlined text-primary text-[20px]" style="${ssrRenderStyle({ "font-variation-settings": "'FILL' 1" })}">smart_toy</span></div><div class="bg-surface-container-lowest border border-outline-variant text-on-surface p-sm md:p-md rounded-2xl rounded-tl-sm shadow-medical flex items-center gap-xs"><span class="material-symbols-outlined animate-spin text-primary text-[18px]">progress_activity</span><p class="font-body-md text-body-md text-on-surface-variant">AI \u0E01\u0E33\u0E25\u0E31\u0E07\u0E1E\u0E34\u0E21\u0E1E\u0E4C...</p></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (errorMessage.value) {
        _push(`<div class="rounded-xl border border-error bg-error-container px-sm py-2 text-body-sm text-error">${ssrInterpolate(errorMessage.value)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="p-sm md:p-md bg-surface border-t border-outline-variant shrink-0 z-10 mb-[60px] lg:mb-0"><div class="max-w-3xl mx-auto flex items-end gap-sm bg-surface-container-lowest border border-outline-variant rounded-2xl p-xs shadow-sm focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all"><button class="p-sm text-on-surface-variant hover:text-primary transition-colors shrink-0"><span class="material-symbols-outlined">attach_file</span></button><textarea class="w-full bg-transparent border-none focus:ring-0 resize-none max-h-32 py-sm font-body-md text-body-md text-on-surface placeholder:text-outline" placeholder="\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E2D\u0E1A\u0E16\u0E32\u0E21\u0E04\u0E33\u0E16\u0E32\u0E21\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E17\u0E22\u0E4C..." rows="1">${ssrInterpolate(userText.value)}</textarea><button class="p-sm bg-primary text-on-primary rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0 shadow-sm flex items-center justify-center w-12 h-12 mb-xs mr-xs disabled:opacity-60 disabled:cursor-not-allowed" type="button"${ssrIncludeBooleanAttr(isSending.value || !userText.value.trim()) ? " disabled" : ""}>`);
      if (!isSending.value) {
        _push(`<span class="material-symbols-outlined" style="${ssrRenderStyle({ "font-variation-settings": "'FILL' 1" })}">send</span>`);
      } else {
        _push(`<span class="material-symbols-outlined animate-spin">progress_activity</span>`);
      }
      _push(`</button></div><div class="text-center mt-xs"><span class="font-label-sm text-label-sm text-outline flex items-center justify-center gap-1"><span class="material-symbols-outlined text-[14px]">shield_locked</span> MedBot AI \u0E2D\u0E32\u0E08\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14\u0E44\u0E14\u0E49 \u0E42\u0E1B\u0E23\u0E14\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E17\u0E22\u0E4C\u0E17\u0E35\u0E48\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E40\u0E2A\u0E21\u0E2D </span></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ai-consultation.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=ai-consultation-Bk8xWliw.mjs.map
