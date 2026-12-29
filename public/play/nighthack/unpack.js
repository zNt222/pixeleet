/*
  The game travels in pieces and is put back together here. The engine (.wasm)
  is compressed to about a third of its size, and the data (.pck) is split in two
  because some tools refuse large files. The game asks for the original names.
*/
{
  const PCK_PARTS = 2;
  const realFetch = window.fetch.bind(window);
  const answer = (body, type) => new Response(body, { status: 200, headers: { "Content-Type": type } });
  window.fetch = async (input, ...rest) => {
    const url = String(input.url || input);
    const path = url.split("?")[0];
    if (path.endsWith(".wasm")) {
      const packed = await realFetch(url + ".gz", ...rest);
      return packed.ok ? answer(packed.body.pipeThrough(new DecompressionStream("gzip")), "application/wasm") : packed;
    }
    if (path.endsWith(".pck")) {
      const parts = await Promise.all(Array.from({ length: PCK_PARTS }, (_, i) => realFetch(url.replace(".pck", `${i + 1}.pck`), ...rest)));
      const broken = parts.find((part) => !part.ok);
      if (broken) return broken;
      const { readable, writable } = new TransformStream();
      (async () => {
        for (const part of parts) await part.body.pipeTo(writable, { preventClose: true });
        await writable.close();
      })().catch((error) => writable.abort(error).catch(() => {}));
      return answer(readable, "application/octet-stream");
    }
    return realFetch(input, ...rest);
  };
}
