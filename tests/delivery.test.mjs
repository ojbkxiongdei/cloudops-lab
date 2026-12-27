import test from "node:test";
import assert from "node:assert/strict";
import { sendRequest } from "../src/data/delivery.mjs";

const url = "https://formsubmit.co/ajax/owner@example.com";
const site = "https://ojbkxiongdei.github.io/cloudops-lab/";
const body = {
  category: "3",
  language: "en",
  requestId: "test-case",
  page: "/cloudops-lab/en/",
  name: "Test",
  message: "中文和 & #\nSecond line",
  website: "",
  email: "test@example.com",
};

test("同一验证地址接收双语需求，邮件标题固定，保留回邮地址和换行", async () => {
  const status = await sendRequest(
    url,
    { ...body, _cc: "other@example.com" },
    site,
    async (endpoint, options) => {
      assert.equal(endpoint, url);
      assert.equal(options.method, "POST");
      assert.equal(options.credentials, "omit");
      const fields = JSON.parse(options.body);
      assert.equal(fields._url, site);
      assert.equal(fields.service, "出海独立站运维");
      assert.equal(fields.email, body.email);
      assert.equal(fields.message, body.message);
      assert.equal(fields.source, body.page);
      assert.equal(fields._cc, undefined);
      return Response.json({ success: "true" });
    },
  );
  assert.equal(status, "accepted");
});

test("HTTP 200 但未激活、限流、接收失败时不能显示成功", async () => {
  for (const [data, code, expected] of [
    [{ success: "false", message: "This form needs Activation." }, 200, "activation"],
    [{ success: false }, 200, "failed"],
    [{ success: "false" }, 200, "failed"],
    [{}, 200, "failed"],
    [{ success: true }, 500, "failed"],
    [{}, 429, "limited"],
  ])
    assert.equal(
      await sendRequest(url, body, site, async () => Response.json(data, { status: code })),
      expected,
    );
  await assert.rejects(sendRequest(url, body, site, async () => new Response("offline")));
});
test("机器人字段不触发外部请求，专用接口必须回传匹配的编号", async () => {
  assert.equal(
    await sendRequest(url, { ...body, website: "filled" }, site, () => assert.fail()),
    "failed",
  );
  for (const [requestId, result] of [
    ["different", "failed"],
    [body.requestId, "accepted"],
  ]) {
    assert.equal(
      await sendRequest("https://example.com/inquiries", body, site, async () =>
        Response.json({ accepted: true, requestId }),
      ),
      result,
    );
  }
});
