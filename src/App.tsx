import { useState, useCallback, useRef } from 'react';
import type { AppState, BuilderInfo, ImageAdjust } from './types';
import { Header } from './components/Header';
import { LandingHero } from './components/LandingHero';
import { GeneratorLayout } from './components/GeneratorLayout';
import { loadImageFile, revokeUrl } from './utils/image/loader';
import { defaultImageAdjust } from './utils/image/crop';

const initialBuilderInfo: BuilderInfo = {
  name: '',
  role: '',
  builderTitle: '',
  currentlyBuilding: '',
  stack: '',
  eventName: 'HH GOA',
  eventYear: "'26",
  headerLabel: 'BUILDER PASS',
  headerSubLabel: 'IDENTITY CARD',
  buildersCount: '247 BUILDERS',
  location: 'GOA, INDIA',
  dates: '28—31 OCT 2026',
  coordinates: '15.2993° N · 74.1240° E',
  hashtag: '#FrameInGoa',
  website: 'hhgoa.com',
};

const initialState: AppState = {
  photo: null,
  photoUrl: null,
  format: 'pfp',
  builderInfo: initialBuilderInfo,
  imageAdjust: defaultImageAdjust,
  generatedImage: null,
  isGenerating: false,
  isDragging: false,
  error: null,
  step: 'upload',
};

export default function App() {
  const [state, setState] = useState<AppState>(initialState);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const update = useCallback((patch: Partial<AppState>) =>
    setState(prev => ({ ...prev, ...patch })), []);

  const handleFormatChange = useCallback((f: 'pfp' | 'builder') => update({ format: f, generatedImage: null }), [update]);
  const handleBuilderInfoChange = useCallback((info: BuilderInfo) => setState(prev => ({ ...prev, builderInfo: info, generatedImage: null })), []);
  const handleImageAdjustChange = useCallback((adjust: ImageAdjust) => setState(prev => ({ ...prev, imageAdjust: adjust, generatedImage: null })), []);
  const handleGeneratedImage = useCallback((url: string) => update({ generatedImage: url }), [update]);
  const handleGenerating = useCallback((v: boolean) => update({ isGenerating: v }), [update]);
  const handleError = useCallback((e: string | null) => update({ error: e }), [update]);

  const handleFile = useCallback(async (file: File) => {
    update({ error: null, isGenerating: false });
    try {
      const { url } = await loadImageFile(file);
      setState(prev => {
        if (prev.photoUrl) revokeUrl(prev.photoUrl);
        if (prev.generatedImage) revokeUrl(prev.generatedImage);
        return {
          ...prev,
          photo: file,
          photoUrl: url,
          generatedImage: null,
          error: null,
          step: 'generate',
        };
      });
    } catch (err) {
      update({ error: err instanceof Error ? err.message : 'Could not load image. Please try another file.' });
    }
  }, []);

  const handleReset = useCallback(() => {
    setState(prev => {
      if (prev.photoUrl) revokeUrl(prev.photoUrl);
      if (prev.generatedImage) revokeUrl(prev.generatedImage);
      return { ...initialState };
    });
  }, []);

  const handleChangePhoto = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <>
      <Header
        showReset={state.step === 'generate'}
        onReset={handleReset}
      />

      {state.step === 'upload' ? (
        <LandingHero onFile={handleFile} error={state.error} />
      ) : (
        <GeneratorLayout
          state={state}
          onFormatChange={handleFormatChange}
          onBuilderInfoChange={handleBuilderInfoChange}
          onImageAdjustChange={handleImageAdjustChange}
          onGeneratedImage={handleGeneratedImage}
          onGenerating={handleGenerating}
          onError={handleError}
          onChangePhoto={handleChangePhoto}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/jpeg,image/png,image/webp,image/heic,image/heif"
        style={{ display: 'none' }}
        onChange={e => {
          if (e.target.files?.[0]) {
            handleFile(e.target.files[0]);
            e.target.value = '';
          }
        }}
        aria-label="Replace photo"
      />
    </>
  );
}
