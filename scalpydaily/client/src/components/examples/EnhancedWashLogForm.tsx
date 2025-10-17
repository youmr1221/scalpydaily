import EnhancedWashLogForm from '../EnhancedWashLogForm';

export default function EnhancedWashLogFormExample() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <EnhancedWashLogForm
        onSave={(data) => console.log('Saved:', data)}
        initialData={{
          washType: "normal",
          usedConditioner: true,
        }}
      />
    </div>
  );
}
