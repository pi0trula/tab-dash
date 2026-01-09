type ConfigLoaderProps = {
  errorMessage: string;
};

export default function ConfigLoader({ errorMessage }: ConfigLoaderProps) {
  return (
    <div className="w-full h-full flex justify-center items-center">
      {errorMessage.length === 0 ? (
        <div>Config is loading...</div>
      ) : (
        <div className="text-red-500">{errorMessage}</div>
      )}
    </div>
  );
}
