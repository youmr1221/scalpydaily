import WashLogToggle from '../WashLogToggle';

export default function WashLogToggleExample() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <WashLogToggle
        onSave={(washed) => console.log('Washed:', washed)}
        initialValue={true}
      />
    </div>
  );
}
