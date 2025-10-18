const formatToThreeDigits = (number: number) => {
  return number.toString().padStart(3, "0");
};
export default formatToThreeDigits;
