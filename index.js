const shareBtn = document.querySelector(".share-btn");
const shareToast = document.querySelector(".share-toast");

shareBtn.addEventListener("click", (e) => {
  if (shareToast.classList.contains("hidden")) {
    shareToast.classList.remove("hidden");
    shareToast.setAttribute("aria-hidden", "false");
  } else {
    shareToast.classList.add("hidden");
    shareToast.setAttribute("aria-hidden", "true");
  }
});
