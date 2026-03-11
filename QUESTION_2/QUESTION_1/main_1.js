document.getElementById("Execute").addEventListener("click", function () {
  const sentenceInput = document.getElementById("sentence");
  const displayArea = document.getElementById("words");
  const countInput = document.getElementById("sent-count");

  //  values
  const originalText = sentenceInput.value;

  //  Filters for  symbols.... keep letters, numbers...etc
  const filteredText = originalText.replace(/[^a-zA-Z0-9\s-]/g, "");

  //  remove space for arry storing
  const wordsArray = filteredText.split(" ");

  //  lists to keep words ad underline
  let wordsList = [];
  let underlineContent = "";

  for (let i = 0; i < wordsArray.length; i++) {
    let currentWord = wordsArray[i];

    if (currentWord.length > 0) {
      wordsList.push(currentWord);

      // constuct tags ti show content
      underlineContent = underlineContent + "<u>" + currentWord + "</u> ";
    }
  }

  //  Update and refresh count box nn ul words

  countInput.value = wordsList.length;

  displayArea.innerHTML = underlineContent;
});
