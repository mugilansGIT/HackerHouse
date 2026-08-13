import React, { useState } from 'react';
import { PageStep, BuilderPassData } from './types';
import { DEFAULT_PASS_DATA } from './data/samples';
import { LoadingPage } from './components/LoadingPage';
import { HomePage } from './components/HomePage';
import { FormPage } from './components/FormPage';
import { PassResultPage } from './components/PassResultPage';

export default function App() {
  const [step, setStep] = useState<PageStep>('LOADING');
  const [passData, setPassData] = useState<BuilderPassData>(DEFAULT_PASS_DATA);

  return (
    <div className="min-h-screen w-full bg-[#0d5933] text-white">
      {step === 'LOADING' && (
        <LoadingPage onComplete={() => setStep('HOME')} />
      )}

      {step === 'HOME' && (
        <HomePage onCreateClick={() => setStep('FORM')} />
      )}

      {step === 'FORM' && (
        <FormPage
          onBackToHome={() => setStep('HOME')}
          onSubmitForm={(data) => {
            setPassData(data);
            setStep('GENERATED_PASS');
          }}
          initialData={passData}
        />
      )}

      {step === 'GENERATED_PASS' && (
        <PassResultPage
          passData={passData}
          onEditDetails={() => setStep('FORM')}
          onGoHome={() => setStep('HOME')}
        />
      )}
    </div>
  );
}
