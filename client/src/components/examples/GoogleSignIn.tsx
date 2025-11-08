import GoogleSignIn from '../GoogleSignIn';

export default function GoogleSignInExample() {
  return (
    <div className="flex items-center justify-center p-6">
      <GoogleSignIn onSignIn={() => console.log('Signed in')} />
    </div>
  );
}
