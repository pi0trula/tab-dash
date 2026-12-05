type ConfigLoaderProps = {
  errorMessage: string;
};

export default function ConfigLoader({ errorMessage }: ConfigLoaderProps) {
  const skeletons: Array<Array<number>> = [
    [1, 1],
    [1, 1, 1],
    [1, 1],
  ];

  return (
    <div className="w-full min-h-dvh flex justify-center items-center">
      {errorMessage.length === 0 ? (
        <div className="flex flex-col gap-4 items-center">
          {skeletons.map((row, key) => (
            <div key={key} className="flex gap-4">
              {row.map((_, index) => (
                <div
                  key={index}
                  className="h-25 w-25 animate-pulse rounded-md bg-muted"
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4 items-center">
          <h1 className="text-2xl font-bold">Config error</h1>
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-red-500">
            {errorMessage}
          </code>
        </div>
      )}
    </div>
  );
}
