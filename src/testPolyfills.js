// src/testPolyfills.js
import fetch, { Headers, Request, Response } from "cross-fetch";
import { TextEncoder, TextDecoder } from "util";
import {
  TransformStream,
  WritableStream,
  ReadableStream,
} from "stream/web";

// fetch API
global.fetch = fetch;
global.Headers = Headers;
global.Request = Request;
global.Response = Response;

// encoding
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// streams (полный набор)
global.TransformStream = TransformStream;
global.WritableStream = WritableStream;
global.ReadableStream = ReadableStream;

// BroadcastChannel (заглушка)
class MockBroadcastChannel {
  constructor() {}
  postMessage() {}
  close() {}
  addEventListener() {}
  removeEventListener() {}
}

global.BroadcastChannel = MockBroadcastChannel;