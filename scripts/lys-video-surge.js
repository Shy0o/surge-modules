const headers = $request.headers;
const url = $request.url;

if (url.includes("/api/app/vid/m3u8/") && url.includes(".m3u8")) {
  console.log("检测到 00po 视频请求: " + url);

  let directUrl = url.replace(
    /\/\/[^.]+\.00po\.shop\//,
    "//oihqwlma.00po.shop/",
  );
  directUrl = directUrl.replace(/&seconds=\d+/, "");
  directUrl = directUrl.replace(/\?seconds=\d+&?/, "?");
  directUrl = directUrl.replace(/\?$/, "");

  const urlObject = new URL(directUrl);
  const params = new URLSearchParams(urlObject.search);
  const cleanParams = new URLSearchParams();

  for (const [key, value] of params) {
    if (key !== "seconds" && key !== "") {
      cleanParams.append(key, value);
    }
  }

  const baseUrl = directUrl.split("?")[0];
  const cleanUrl =
    baseUrl + (cleanParams.toString() ? "?" + cleanParams.toString() : "");

  console.log("转换后的视频链接: " + cleanUrl);
  $notification.post(
    "🎬 视频链接捕获成功",
    "点击通知可跳转观看",
    "",
    { url: cleanUrl },
  );
}

// Surge 的 http-request 脚本必须直接返回 headers，而不是 QX 的 response 包装。
$done({ headers });
