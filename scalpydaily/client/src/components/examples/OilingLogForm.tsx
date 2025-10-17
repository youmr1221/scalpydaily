import OilingLogForm from '../OilingLogForm';

export default function OilingLogFormExample() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <OilingLogForm
        onSave={(data) => console.log('Saved:', data)}
        initialData={{
          oilingLevel: 3,
          oilUsed: "Coconut oil",
        }}
      />
    </div>
  );
}
