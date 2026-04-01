const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function clickRemove() {
  const items = document.querySelectorAll('ytd-menu-service-item-renderer');

  for (const item of items) {
    if (item.innerText.includes("Remove from Liked videos")) {
      item.click();
      return true;
    }
  }
  return false;
}

async function run() {
  while (true) {
    const menus = document.querySelectorAll(
      'ytd-playlist-video-renderer button#button[aria-label="Action menu"]'
    );

    console.log("Menus found:", menus.length);

    for (const btn of menus) {
      btn.click();
      await delay(700);

      const removed = await clickRemove();
      await delay(1000);

      if (!removed) console.log("Remove option not found");
    }

    // Scroll to load more videos
    window.scrollBy(0, 1200);
    await delay(1500);
  }
}

run();
