/*
  The game engine travels compressed (about a third of the size) and is unpacked
  here. When the game asks for the .wasm file, it gets the .wasm.gz one, opened.
*/
{
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, ...rest) => {
    const url = String(input.url || input);
    if (!url.split("?")[0].endsWith(".wasm")) return realFetch(input, ...rest);
    const packed = await realFetch(url + ".gz", ...rest);
    if (!packed.ok) return packed;
    const body = packed.body.pipeThrough(new DecompressionStream("gzip"));
    return new Response(body, { status: 200, headers: { "Content-Type": "application/wasm" } });
  };
}
