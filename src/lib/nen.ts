/** Nền sáng hay tối: lưu trên máy người học, ghi vào data-nen của thẻ html để CSS đọc. */
export const THEME_KEY = "nen", THEME_EVENT = "doi-nen";
/** Chạy trước khi trang vẽ, để người chọn nền tối không bị lóe nền sáng. */
export const THEME_SCRIPT = `try{var n=localStorage.getItem("${THEME_KEY}")}catch(e){}document.documentElement.dataset.nen=n||(matchMedia("(prefers-color-scheme: dark)").matches?"toi":"sang")`;
