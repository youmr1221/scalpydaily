import ScalpLogForm from '../ScalpLogForm';

export default function ScalpLogFormExample() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <ScalpLogForm
        onSave={(data) => console.log('Saved:', data)}
        initialData={{
          itchLevel: 3,
          flakesSeverity: 2,
          oilinessLevel: 3,
          hairShedding: 45,
          notes: "Went to gym in the morning",
        }}
      />
    </div>
  );
}
