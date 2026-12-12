const errorNode = async (state) => {
  return {
    finalResponse: {
      success: false,
      message: state.error || "Something went wrong during analysis."
    }
  };
};

export default errorNode;