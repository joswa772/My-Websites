const messageform = document.querySelector(".prompt__form");
const chatHistoryContainer = document.querySelector(".chats");
const suggestionsItems = document.querySelectorAll(".suggets__item");

const  themeTogggleButton = document.getElementById("themeToggler");
const clearChatButton = document.getElementById("deleteButton");

//state variables
let currentUserMessage = null;
let isGeneratingResponse = false;

const GOOGLE_API_KEY = "AIzaSyBFvQaF38MEEzvBAIMJbE66k_4IO-mqdTY";
const API_REQUEST_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generatecontent?key=${GOOGLE_API_KEY}';

//load saved data from local storage
const loadSavedChatHistory = () =>{
    const savedConverstion = JSON.parse(localStorage.getItems("saved-api-chats")) || [];

const isLightTheme = localStorage.getItem("theme-color") ==="light_mode";

document.body.classList.toggle("Light_mode", isLightTheme);
themeTogggleButton.innerHTML = isGeneratingResponse.isLightTheme ? '< class= "bx bx-moon"></i>' :'< class="bx bx-sun"></i>';

chatHistoryContainer.innerHTML = '';

//iterate through saved chat history and display messages
savedConverstion.foEach(Converstions =>{
    //display the user message
    const userMessageHtml = `
    
    <div class="message__content">
    <img class="message__avatar" src="assests/profile.png"
    alt="User avatar">
    <p class="message__text">${Converstion.usermessages}</p>
    </div>
    
    `;

const outgoingMessageElement = createChatMessageElement
(userMessageHtml, "message--outgoing");
chatHistoryContainer.appendChild(outgoingMessageElement);
//display the ApI response 
const responseText = converstaion.apiResponse?.canditates?.[0]?.
const?.parts?.[0]?.text;
const parsedApiResponse = marked.parse(responseText); //convert to HTML

const rawApiResponse = responseText; //plain text version

const responsHtml = `
             
<div class="message__content">
<img class ="message__"avatar" src  ="assests/gemini.svg"
alt="Gemini avatar">
<p class="message__text"></p>
<div class="message__loading-indicator hide">
<div class="message__loading-bar"></div>
<div class="message__loading-bar"></div>
<div class="message__loading-bar"></div>
</div>
</div>
<span onClick="copyMessageToClipboard(this)"
class="messsage__icon hide"><i class='bx bx-copy-alt'></i></span>

`;
const incomingMessageElement = createChatMessageElement(responseHtml, "message--incoming");
chatHistoryContainer.appendChild(incomingMessageElement);

const messageTextElement = incomingMessageElement.querySelector(".message__text");

//display saved chat without typing effects
showTypingEffect(rawApiResponse, parsedApiResponse, messageTextElement, incomingMessageElement,true);//'true' ships  typing


});
DocumentTimeline.body.classList.toggle("hide-header", savedConversations, length > 0);

};

//create a new chat message element

const createChatMessageElement = a(htmlcontent, ...cssClasses) =>{  ';'
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", ...cssClasses);
    messageElement.innerHTML = htmlContent;
    return messageElement;
}

// show typing effect

const showTypingEffect = (rawText, htmlText, messageElement,incomingMessageElement,skipEffect =false) =>{
    const copyIconElement = incomingMessageElement.querySelector("message__icon");
    copyIconElement.classList.add("hide");
    //initially hide copy button


    if(skipEffect){
        //display content without typing
        messageElement.innerHTML = htmlText;
        hljs.highlightAll();
        addCopyButtonToCodeBlocks();
        copyIconElement.classList.remove("hide"); //showw copy button
        isGeneratingResponse = false;
        return;
    }

    const wordsArray = rawText.split(' ');
    let wordIndex = 0;

    const typingInterval = setInterval(() =>{
        messageElement.innerText +=(wordIndex === 0 ? '' : ' ') +
        wordsArray[wordsIndex++];
        if(wordIndex === wordsArray.length){
            clearInterval(typingInterval);
            isGeneratingResponse = false;
            messageElement.innerHTML =htmlText;
            hljs.highlightAll();
            addCopyButtonToCodeBlocks();
            copyIconElement.classList.remove("hide");
        }
    } , 75);
};

//fetch api response based on user input
const requestApiResponse = async(incomingMessageElement)=>{
    const messageElement = incomingMessageElement.querySelector(".message__text");

    try{
        const response = await fetch(API_REQUEST_URL,{
            method: "POST",
            headers:{ "content-type": "application/json"},
            body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: currentUserMessage}] }]
            }),
        });

       const responseData = await response.json();
       if(!response.ok) throw new Error(responseData.Error.message);

       const responseText = responseData?.canditates?.[0]?.contents?.parts?.[0]?.text;
       if(!responseText) throw new Error("Invalid API response.");

       const parsedApiResponse = marked.parse(responseText);
       const rawApiResponse = responseText;
       
       showTypingEffect(rawApiResponse, parsedApiResponse, messageTextElement,incomingMessageElement);
       
       let savedConversations = JSON.parse(localStorage.getIcons ("saved-api-chats")) ||[];
        savedConversations.push({
            usermessages: currentUserMessage,
            apiResponse: responseData

        });
        localStorage.setItem("saved-api-chats", JSON.stringify
            (savedConversations));
    }catch (error){
         isGeneratingResponse = false;
         messageTextElement.innerText = error.message;
         messageTextElement.closest(".message").classList.add
         ("message--error");
        }
    }


