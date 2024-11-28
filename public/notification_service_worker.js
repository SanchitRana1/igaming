/* eslint-disable */
console.log("Service Worker: Module called");

function urlBase64ToUint8Array (base64String) {
  // Function to convert Base64 public key to Uint8Array
  const padding = "=".repeat((4 - (base64String?.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, "+")
    .replace(/_/g, "/");

  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  console.log("Service Worker: Key Buffer");
  return outputArray;
}

async function subscribe (data) {
  async function saveSubscriptionService (subscription) {
    const res = await fetch(
      `${data?.apiKey}/api/v1/common/notification/subscribe`,
      {
        method: "post",
        headers: {
          "Content-type": "application/json",
          Authorization: `AccessToken=${data?.token}`,
        },
        body: JSON.stringify(subscription),
      },
    );
    return res.json();
  }

  try {
    if (!self.registration.pushManager) {
      console.log("Service Worker: PushManager not available.");
    }

    const subscription = await self.registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(data?.publicKey || ""),
    });
    console.log("Service Worker: Subscription created");
    console.log("Service Worker: Subscription => ", subscription);
    const res = await saveSubscriptionService(subscription);
    console.log("Service Worker: Push service status => ", res);
  } catch (error) {
    console.log("Service Worker:: Error in worker activation: ", error);
  }
}

function registerEventListeners () {
  self.addEventListener("install", (e) => {
    console.log("Service Worker: Installed");
    e.waitUntil(
      (async () => {
        const cache = await caches.open("app-cache");
        console.log("[Service Worker] Caching all: app shell and content");
        await cache.addAll(["/", "/index.html", "/src/main.jsx"]);
      })(),
    );
  });

  self.addEventListener("activate", async (e) => {
    console.log("Service Worker: Activated");
  });

  self.addEventListener("push", async (e) => {
    console.log("Service Worker: Push event called");
    if (e.data) {
      try {
        pushData = e.data.json(); // Assuming the push payload is JSON
        console.log("Received push data:", pushData);
        const { title, body, icon, data } = pushData;

        const options = {
          body: body?.EN ? body?.EN : body,
          icon: icon,
          data: data
          //   badge: '/path/to/badge.png', // Optional badge for the notification
        };

        // Display the notification
        await self.registration.showNotification(title?.EN ? title?.EN : title, options);
      } catch (error) {
        console.error("Error parsing push data:", error);
        return;
      }
    }
  });

  self.addEventListener("notificationclick", function (event) {
    console.log("Service Worker: On notification click", event.notification);

    event.notification.close();

    // Add your custom handling for the notification click
    clients.openWindow(event?.notification?.data?.redirectUrl || '/');
  });

  self.addEventListener("message", (event) => {
    if (event.data && event.data.type === "INITIALIZE") {
      const data = event.data.config;
      console.log("Received token:", data);

      // Perform initialization or activation tasks that require the token
      subscribe(data);
    }
  });
}

registerEventListeners();
