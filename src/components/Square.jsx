export default function Square({ value, onClick, disabled }) {
  return (
    <button
      className={`square ${value ? 'taken' : 'available'} ${value === 'X' ? 'x' : ''} ${value === 'O' ? 'o' : ''}`}
      onClick={onClick}
      disabled={disabled || !!value}
    >
      {value}
    </button>
  );
}
