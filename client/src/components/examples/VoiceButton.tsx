import VoiceButton from '../VoiceButton';

export default function VoiceButtonExample() {
  return (
    <div className="flex items-center justify-center p-8">
      <VoiceButton onVoiceInput={(text) => console.log('Voice input:', text)} />
    </div>
  );
}
