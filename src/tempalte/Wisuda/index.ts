// Wisuda Satu (Karin Wijaya - Cream & Gold)
export { WisudaSatuTemplate, WisudaInvitationCard, DEFAULT_WISUDA_DATA } from './satu/satu';
export type { WisudaTemplateData, WisudaSatuProps } from './satu/satu';

// Wisuda Dua (Yolanda Putri - Black & Gold Luxury)
export { WisudaDuaTemplate, WisudaDuaInvitationCard, DEFAULT_WISUDA_DUA_DATA } from './dua/main';
export type { WisudaDuaTemplateData, WisudaDuaProps } from './dua/main';

// 100 Template Wisuda Modular (wisuda-3 s.d. wisuda-102)
export { WISUDA_THEMED_REGISTRY, findWisudaThemedTemplate } from './wisudaRegistry';
export type { WisudaThemedRegistryEntry } from './wisudaRegistry';

export { WisudaSatuTemplate as default } from './satu/satu';
