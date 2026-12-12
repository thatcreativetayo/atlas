# Atlas voice interface

Atlas now offers a voice-first interaction layer in the web assistant.

## Current web implementation

- Speech input uses the browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) when available. It requests microphone access only after the user presses **Speak**.
- Spoken replies use the browser Speech Synthesis API and installed system voices. Voice replies are enabled by default and can be muted at any time.
- The voice layer is isolated in `src/lib/voice.ts` so the recognition and synthesis providers can be replaced without changing chat orchestration.
- Voice input does not auto-submit. The user can review or edit the transcript before sending it.
- Location sharing remains a separate, explicit control and is never enabled by voice.

## Open model options researched

- [Whisper.cpp](https://github.com/ggml-org/whisper.cpp): permissively licensed Whisper inference with Apple Silicon, mobile and WebAssembly support. A good candidate for a future local/offline ASR worker.
- [Sherpa-ONNX](https://github.com/k2-fsa/sherpa-onnx): offline ASR, TTS and VAD with desktop/mobile bindings. A strong candidate for native clients and a self-hosted voice service.
- [Kokoro Web](https://github.com/jalalzia1/kokoro-web): browser-oriented Kokoro TTS implementation; evaluate model hosting, browser memory, voice coverage and licence before bundling it.

## Important limitations

Browser speech recognition is not a guaranteed offline model and browser vendors control the underlying recognition service. Speech synthesis uses voices supplied by the operating system or browser, so voice quality and availability vary. This initial implementation does not upload or persist microphone recordings itself. For deterministic, private offline recognition and synthesis, integrate a pinned Whisper.cpp or Sherpa-ONNX model artifact and a locally hosted Kokoro/Sherpa voice model after validating its licence and performance on target devices.

## Testing checklist

- Grant microphone permission and transcribe a short question.
- Verify interim and final transcripts can be edited before sending.
- Verify recognition errors and permission denial show a readable message.
- Verify assistant replies are spoken when voice output is enabled and silent when muted.
- Verify stopping recognition and unmounting the page release microphone/speech resources.
- Test reduced motion, keyboard navigation, mobile viewport and browser compatibility.
