const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Runs before the page is drawn, so that dark pages never flash white. */
export const themeScript = `try{var p=location.pathname.slice(${base.length});if(localStorage.getItem("theme")==="dark"&&p!=="/"&&p!==""&&p.indexOf("/institutional"))document.documentElement.dataset.theme="dark"}catch(e){}`;
