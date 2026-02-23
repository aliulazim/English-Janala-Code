
// show synonyms for word details
const createElements = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    return htmlElements.join(" ");
};
// This function converts text to speech and plays it in the browser.
function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}


// spinner
const manageSpinner = (stauts) => {
    if (stauts == true) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");

    } else {
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all") //promise of Response
        .then(res => res.json()) //promise of json data
        .then(json => displayLesson(json.data));
}

// Removed active btn 
const removeActive = () => {
    const lessonButtons = document.querySelectorAll(".lesson-btn");
    // console.log(lessonButtons);
    lessonButtons.forEach((btn) => btn.classList.remove("active"));

}

const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);
    fetch(url)
        .then(res => res.json())
        .then(json => {
            removeActive(); // remove all active class
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            // console.log(clickBtn);
            clickBtn.classList.add("active"); //add active class

            displayLevelWord(json.data)

        });

}



const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url)
    const details = await res.json();
    displayWordDetails(details.data);
}

const displayWordDetails = (word) => {
    console.log(word);
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
    <div class="">
  <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation} )</h2>
</div>
<div class="">
  <h2 class="font-bold">Meaning</h2>
  <p>${word.meaning}</p>
</div>
<div class="">
  <h2 class="font-bold">Example</h2>
  <p>${word.sentence}</p>
</div>
<div class="space-x-2">
  <h2 class="font-bold mb-3">সমার্থক শব্দ গুলো / Synonyms</h2>
    <div class="">${createElements(word.synonyms)}</div>
</div>
    
    `;
    document.getElementById("word_modal").showModal();

}



const displayLevelWord = (words) => {
    // console.log(words);
    // 1. get the word container  and empty
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if (words.length == 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full rounded-xl py-15 space-y-6">
            <div class="text-9xl text-[#79716B50]"><i class="fa-solid fa-triangle-exclamation"></i></div>
            <p class="font-medium text-xl text-[#79716B] font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-5xl text-[#292524] font-bangla">নেক্সট Lesson এ যান।</h2>
        </div>
        `;
        manageSpinner(false);
        return;
    }

    // <div class="text-9xl text-[#79716B50]"><i class="fa-solid fa-triangle-exclamation"></i></div>
    //            <img class="mx-auto" src=".assets/alert-error.png" alt="">


    // 2. get into every word
    words.forEach((word) => {
        // console.log(word);
        // 3. create Element
        const card = document.createElement("div");
        card.innerHTML = `
    <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-5">
        <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
        <p class="font-semibold ">Meaning /Pronounciation</p>
        <div class="text-2xl font-medium font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায়নি"}"</div>
        <div class="flex justify-between items-center">
          <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    
    `
        wordContainer.append(card);

    });
    manageSpinner(false);


};


const displayLesson = (lessons) => {
    // 1. get the container  and empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    // 2. get into every lessons
    for (let lesson of lessons) {
        // 3. create Element
        // console.log(lesson);

        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
      <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"> <i class="fa-solid fa-arrow-right-from-bracket"></i> Lesson - ${lesson.level_no}</button>
      
      `
        // 4. append into container
        levelContainer.append(btnDiv);

    }

};
loadLessons();

document.getElementById("btn-search").addEventListener("click", () => {
    removeActive();
    const input = document.getElementById("input-search");
    const searchValue = input.value;
    console.log(searchValue);

    fetch("https://openapi.programming-hero.com/api/words/all")
        .then(res => res.json())
        .then(data => {
            const allWord = data.data;
            console.log(allWord);
            const filterWords = allWord.filter((word) => word.word.toLowerCase().includes(searchValue));
            displayLevelWord(filterWords);


        }
        )

})