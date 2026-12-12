const prepareDatasetText = (dataset) => {
  if (dataset.fileType === "pdf") {
    return dataset.extractedText || "";
  }

  if (dataset.data && dataset.data.length > 0) {
    return dataset.data
      .map((row, index) => {
        const rowText = Object.entries(row)
          .map(([column, value]) => `${column}: ${value}`)
          .join(", ");

        return `Record ${index + 1}: ${rowText}`;
      })
      .join("\n");
  }

  return "";
};

export default prepareDatasetText;