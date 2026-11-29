self.addEventListener('push', function (event) {
  var data = {
    title: 'Sigma Pack',
    body: 'You have a new notification — open your dashboard.',
    url: 'https://sigmapack4-design.github.io/sigma-pack/dashboard.html'
  };
  try {
    if (event.data) {
      var d = event.data.json();
      if (d.title) data.title = d.title;
      if (d.body) data.body = d.body;
      if (d.url) data.url = d.url;
    }
  } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      data: { url: data.url }
    })
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) ||
    'https://sigmapack4-design.github.io/sigma-pack/dashboard.html';
  event.waitUntil(clients.openWindow(url));
});
