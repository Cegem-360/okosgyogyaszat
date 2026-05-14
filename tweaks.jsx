/* global React, ReactDOM, TweaksPanel, useTweaks, TweakSection, TweakColor, TweakSelect, TweakRadio */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "petrol",
  "fontset": "bricolage",
  "menuLayout": "buttons"
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.body.dataset.palette = t.palette;
    document.body.dataset.fontset = t.fontset;
    document.body.dataset.layout  = t.menuLayout;
  }, [t.palette, t.fontset, t.menuLayout]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Színpaletta">
        <TweakRadio
          value={t.palette}
          onChange={(v) => setTweak("palette", v)}
          options={[
            { value: "petrol",   label: "Brand" },
            { value: "deep",     label: "Deep teal" },
            { value: "magenta",  label: "Magenta" },
            { value: "graphite", label: "Graphite" },
          ]}
        />
      </TweakSection>

      <TweakSection title="Tipográfia">
        <TweakRadio
          value={t.fontset}
          onChange={(v) => setTweak("fontset", v)}
          options={[
            { value: "bricolage",      label: "Bricolage + Manrope" },
            { value: "serif-display",  label: "Serif címek" },
            { value: "grotesk",        label: "Tiszta grotesk" },
          ]}
        />
      </TweakSection>

      <TweakSection title="Menü elrendezés">
        <TweakRadio
          value={t.menuLayout}
          onChange={(v) => setTweak("menuLayout", v)}
          options={[
            { value: "buttons", label: "Gombsoros (alapértelmezett)" },
            { value: "sidebar", label: "Bal oldali vertikális menü" },
          ]}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("tweaks-root")).render(<TweaksApp />);
