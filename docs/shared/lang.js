document.documentElement.lang=(function(){try{var s=localStorage.getItem("lang");if(s==="sv"||s==="en")return s}catch(e){}return /^(sv|nb|nn|no|da)/i.test(navigator.language)?"sv":"en"})();
