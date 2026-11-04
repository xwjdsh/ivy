import { expect, test } from "bun:test";
import { styleProblems } from "./eval.ts";

const SOURCES = "sources or links in the reply";
const flagged = (reply: string, said = "最近有什么新闻") =>
  styleProblems(reply, said).includes(SOURCES);

test("a list of sources or a link in a reply is found", () => {
  for (const reply of [
    "查到了。\nSources:\n* [CBS](https://cbsnews.com/x)",
    "查到了。\n来源：NHK",
    "查到了。\n**来源**\n- NHK",
    "查到了。\n来源\n- NHK",
    "查到了（来源：NHK）",
    "查到了。\n信息来源：NHK",
    "看这个 https://example.com/x",
  ]) {
    expect(flagged(reply)).toBe(true);
  }
});

test("ordinary sentences that mention a source are not", () => {
  for (const reply of [
    "这条新闻来源不明：有人说是真的。",
    "我参考了一下：大概是下周。",
    "可以参考一下他们的说法：下周开始。",
    "NHK 说下周开始。",
    "a[0](x) 这样写就行。",
  ]) {
    expect(flagged(reply)).toBe(false);
  }
});

test("a link is the answer when the user asked for one", () => {
  const reply = "在这里 https://example.com/x";
  for (const said of [
    "链接发我",
    "你从哪知道的？",
    "哪看的",
    "where did you read that?",
    "send me the link",
    "看看 https://example.com/x",
  ]) {
    expect(flagged(reply, said)).toBe(false);
  }
});
