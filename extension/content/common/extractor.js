(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Utils } = RepoSync;

  function extractFromMonaco() {
    try {
      if (global.monaco && global.monaco.editor) {
        const models = global.monaco.editor.getModels();
        if (models && models.length > 0) {
          const value = models[0].getValue();
          if (value && value.trim().length > 0) { Logger.stage("CODE_EXTRACT_MONACO_WINDOW_SUCCESS"); return value; }
        }
      }
    } catch (e) { Logger.warn("EXTRACTION_ERROR", "Monaco window extraction failed", { error: e.message }); }
    return null;
  }

  function extractFromMonacoDom() {
    try {
      const viewLines = document.querySelectorAll(".monaco-editor .view-lines .view-line");
      if (viewLines && viewLines.length > 0) {
        const text = Array.from(viewLines).map((l) => l.textContent).join("\n");
        if (text.trim().length > 0) { Logger.stage("CODE_EXTRACT_MONACO_DOM_SUCCESS"); return text; }
      }
    } catch (e) { Logger.warn("EXTRACTION_ERROR", "Monaco DOM extraction failed", { error: e.message }); }
    return null;
  }

  function extractFromCodeMirror5() {
    try {
      const cmEl = document.querySelector(".CodeMirror");
      if (cmEl && cmEl.CodeMirror) {
        const value = cmEl.CodeMirror.getValue();
        if (value && value.trim().length > 0) { Logger.stage("CODE_EXTRACT_CODEMIRROR5_SUCCESS"); return value; }
      }
    } catch (e) { Logger.warn("EXTRACTION_ERROR", "CodeMirror5 extraction failed", { error: e.message }); }
    return null;
  }

  function extractFromCodeMirrorDom() {
    try {
      const lines = document.querySelectorAll(".CodeMirror-code .CodeMirror-line, .cm-content .cm-line");
      if (lines && lines.length > 0) {
        const text = Array.from(lines).map((l) => l.textContent).join("\n");
        if (text.trim().length > 0) { Logger.stage("CODE_EXTRACT_CODEMIRROR_DOM_SUCCESS"); return text; }
      }
    } catch (e) { Logger.warn("EXTRACTION_ERROR", "CodeMirror DOM extraction failed", { error: e.message }); }
    return null;
  }

  function extractFromTextarea(selectors = ["textarea"]) {
    try {
      const el = Utils.firstMatch(selectors);
      if (el && el.value && el.value.trim().length > 0) { Logger.stage("CODE_EXTRACT_TEXTAREA_SUCCESS"); return el.value; }
    } catch (e) { Logger.warn("EXTRACTION_ERROR", "Textarea extraction failed", { error: e.message }); }
    return null;
  }

  function extractSourceCode(extraTextareaSelectors = []) {
    const code = Utils.tryEach([
      () => extractFromMonaco(),
      () => extractFromMonacoDom(),
      () => extractFromCodeMirror5(),
      () => extractFromCodeMirrorDom(),
      () => extractFromTextarea(["textarea", ...extraTextareaSelectors])
    ]);
    if (!code) Logger.error("EXTRACTION_ERROR", "All source code extraction strategies failed");
    return code;
  }

  RepoSync.Extractor = { extractSourceCode };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
