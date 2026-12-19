
//======================================================================
//定義群
//======================================================================
//ページの変更
const Anki = document.getElementById("anki")
const Explain = document.getElementById("explain")
const CreateDestroy = document.getElementById("create-destroy")
const AnkiButton = document.getElementById("anki-button")
const ExplainButton = document.getElementById("explain-button")
const CreateDestroyButton = document.getElementById("create-destroy-button")
//定義
const SeeAnswer = document.getElementById("see-answer")
const Answer = document.getElementById("answer")
const AnswerBox = document.getElementById("answer-box")
const Question = document.getElementById("question")
const NextQuestion = document.getElementById("next-question")
const PrevQuestion = document.getElementById("prev-question")
const FinishScreen = document.getElementById("finish-screen")
const CheckCard = document.getElementById("check-card")
//セット関係の定義
const GroupSelect = document.getElementById("group-select")
const AllOrImportantSelect = document.getElementById("all-or-important-select")

//全てor重要関係の定義
const SelectAll = document.getElementById("select-all-order")
const SelectChecked = document.getElementById("select-checked-order")

//カードの定義
const Card = document.querySelector(".card")

//画像関係の定義
const NewQuestionImage = document.getElementById("new-question-image")
let NewQuestionImageData = null
const ChangeImagePreview = document.createElement("img")

ChangeImagePreview.id = "change-image-preview"



const ResetNewQuestionImage = document.getElementById("reset-new-question-image")
const QuestionImage = document.getElementById("question-image")

//ランダム関係の定義
const SelectAllRandom = document.getElementById("select-all-random")
const SelectCheckedRandom = document.getElementById("select-checked-random")

//問題共有関係の定義
const ShareGroup = document.getElementById("share-group")
const ShareQuestion = document.getElementById("share-question")
const ShareCopyButton = document.getElementById("share-copy-button")
const Hanei = document.getElementById("hanei")

//バックアップ関係の定義
const BackupButton = document.getElementById("backup-button")
const RestoreFile = document.getElementById("restore-file")
const RestoreButton = document.getElementById("restore-button")
//=====================================================================
//管理
//=====================================================================
//カード管理
let CardNumber = 0;

//セットの定義
const GroupList = document.getElementById("group-list")
//セットの定義
let groups = [
    {
        name:"気象",
        id:"group-00",
        questions:[
            {
                question:"地表(高度0km)から高度約11kmの層",
                answer:"対流圏",
                checked:false,
                image:null
            },
            {
                question:"オゾン層が存在し、紫外線を吸収する層",
                answer:"成層圏",
                checked:false,
                image:null
            }
        ]
    },
    {
        name:"地理",
        id:"group-01",
        questions:[
            {
                question:"地中海性気候",
                answer:"Cs",
                checked:false,
                image:null
            }
        ]
    }
]


//======================================================================
//チェック済みカードの管理

let checkedQuestions = [];

function updateCheckedButton(){
    checkedQuestions = currentQuestions.filter(question => question.checked === true)
    if(checkedQuestions.length === 0){
        SelectChecked.style.display = "none";
        SelectCheckedRandom.style.display = "none"
    }else{
        SelectChecked.style.display = "block";
        SelectCheckedRandom.style.display = "block"
    }
}

//使用するカードの管理

let currentQuestions = [];

//ボタンの動作を確認する
function checkbutton(){
    if(currentQuestions.length === CardNumber){ //最後の画面(終了画面)
        NextQuestion.disabled = true;
        PrevQuestion.disabled = false;
    }else if(CardNumber === 0){ //最初
        NextQuestion.disabled = false;
        PrevQuestion.disabled = true;
    }else{ //途中
        NextQuestion.disabled = false;
        PrevQuestion.disabled = false;
    }
}

//カードをめくる
function showcard(){
    checkbutton();
    if(CardNumber < currentQuestions.length){
        FinishScreen.style.display="none";
        Card.style.display="block";
        Question.textContent = currentQuestions[CardNumber].question
        Answer.textContent = currentQuestions[CardNumber].answer
        AnswerBox.style.display="none";
        SeeAnswer.textContent="答"

        checkbutton();

        CheckCard.checked = currentQuestions[CardNumber].checked;

        if(currentQuestions[CardNumber].image){
            QuestionImage.src = currentQuestions[CardNumber].image
            QuestionImage.style.display = "block"
            Expansion.style.display = "block"
        }else{
            QuestionImage.removeAttribute("src")
            QuestionImage.style.display = "none"
            Expansion.style.display = "none"
        }

    }else{
        FinishScreen.style.display="block";
        Card.style.display="none";
    }
    
}


//始める
function ankistart (){
    CardNumber = 0;
    
    showcard();
}










//=====================================================================
//画像
//=====================================================================
//NewQuestionImage：HTMLのinput要素そのもの
//NewQuestionImage.files：選択されたファイルの一覧
//NewQuestionImage.files[0]：実際に選択されたファイル
//Reader.result は FileReaderが読み込み終わったファイルの内容を格納する場所
/*
NewQuestionImage.addEventListener("change",()=>{
    const Reader = new FileReader() //これでファイルを読み込むためのオブジェクトを作れる
    Reader.onload = () => {
        NewQuestionImageData = Reader.result

        console.log(NewQuestionImageData)
    }

    Reader.readAsDataURL(NewQuestionImage.files[0])

    console.log(NewQuestionImageData)
})

if(NewQuestionImage.files[0] === undefined){
    NewQuestionImageData = null
    console.log(NewQuestionImageData)
}else{
    const Reader = new FileReader()
    Reader.onload = () => {
        NewQuestionImageData = Reader.result
    }
    Reader.readAsDataURL(NewQuestionImage.files[0])
}

ResetNewQuestionImage.addEventListener("click",()=>{
    NewQuestionImage.value = ""
    NewQuestionImageData = null
})*/
NewQuestionImage.addEventListener("change",()=>{
    const File = NewQuestionImage.files[0]
    NewQuestionImageData = null
    if(!File){
        updateDecisionButton()
        return
    }
    const Reader = new FileReader()
    Reader.onload = ()=>{
        NewQuestionImageData = Reader.result
        updateDecisionButton()
        console.log("画像読み込み完了")
    }
    Reader.onerror = ()=>{
        alert("画像の読み込みに失敗しました")
        NewQuestionImageData = null
        updateDecisionButton()
    }
    Reader.readAsDataURL(File)
})

//=====================================================================
//画像拡大機能
//=====================================================================
const Expansion = document.getElementById("expansion")
const ImageModal = document.getElementById("image-modal")
const ExpandedImage = document.getElementById("expanded-image")

Expansion.addEventListener("click",()=>{
    ImageModal.style.display = "flex"
    ExpandedImage.style.display = "block"
    ExpandedImage.src = QuestionImage.src
})


ExpandedImage.addEventListener("click",()=>{
    ImageModal.style.display = "none"
})
//=====================================================================
//localStrage保存
//=====================================================================
/*const karitext = ["気象","地理","歴史"];
const Jkaritext = JSON.stringify(karitext)
localStorage.setItem("text",Jkaritext)

const JJkaritext = JSON.parse(localStorage.getItem("text"))*/

const SavedGroups = localStorage.getItem("groups")
if(SavedGroups === null){
    groups = []
}else{
    groups = JSON.parse(SavedGroups)
}

function SaveGroups(){
    const Jgroups = JSON.stringify(groups)
    localStorage.setItem("groups",Jgroups)
}

//=====================================================================
//localStrage保存
//=====================================================================

function ResetGroups(){
    groups = [
    {
        name:"気象",
        id:"group-00",
        questions:[
            {
                question:"地表(高度0km)から高度約11kmの層",
                answer:"対流圏",
                checked:false
            },
            {
                question:"オゾン層が存在し、紫外線を吸収する層",
                answer:"成層圏",
                checked:false
            }
        ]
    },
    {
        name:"地理",
        id:"group-01",
        questions:[
            {
                question:"地中海性気候",
                answer:"Cs",
                checked:false
            }
        ]
    }
]
}

if(SavedGroups === null){
    ResetGroups()
    SaveGroups()
}else{
    groups = JSON.parse(SavedGroups)
}

//=====================================================================
//ここからは問題作成
//=====================================================================
function dg (a){
    return document.getElementById(a)
}
const NewQuestion = dg("new-question")
const NewAnswer = dg("new-answer")
const SelectWhereGroup = dg("select--where-group")
const DecisionNewQuestion = dg("decision-new-question")

function updateNewQuestionList(){
    SelectWhereGroup.innerHTML=""
    groups.forEach((group)=>{
        const option = document.createElement("option")
        option.textContent= group.name
        option.value = group.id
        SelectWhereGroup.appendChild(option)
    })
}

function updateDecisionButton(){

    if(NewQuestion.value === "" || NewAnswer.value === "" || (NewQuestionImage.files.length >0 && NewQuestionImageData === null)){
        DecisionNewQuestion.disabled = true
    }else{
        DecisionNewQuestion.disabled = false
    }
}

NewQuestion.addEventListener("input",()=>{
    updateDecisionButton()
})

NewAnswer.addEventListener("input",()=>{
    updateDecisionButton()
})

DecisionNewQuestion.addEventListener("click",()=>{
    if(NewQuestion.value === "" || NewAnswer.value === ""){
        return
    }
    const SelectedGroup = groups.find((group)=>{
    return group.id === SelectWhereGroup.value
    })
    SelectedGroup.questions.push({
    question:NewQuestion.value,
    answer:NewAnswer.value,
    checked:false,
    image:NewQuestionImageData
    })
    NewQuestionImage.value = ""
    NewQuestionImageData = null
    NewQuestion.value = ""
    NewAnswer.value = ""
    SaveGroups()
    updateDecisionButton()
    updateCheckedButton();
    updateQuestionList()
    updateChangeQuestionList()
})




//=====================================================================
//ここからは問題編集と削除
//=====================================================================
const SelectChangeQuestonBox =dg("select-change-question-box")
const SelectChangeQuestionButton =dg("select-change-question-button")
const ChangeQuestionScreen =dg("change-question-screen")
const ChangeQuestionBox =dg("change-question-box")
const ChangeAnswerBox =dg("change-answer-box")
const ChangeGroupBox =dg("change-group-box")
const ChangeImageBox =dg("change-image-box")
const KeepChangeGroupButton =dg("keep-change-group-button")
const DestroyQuestionBox =dg("destroy-question-box")
const DestroyQuestionButton =dg("destroy-question-button")

let EditingQuestion

let EditingGroup
let EditingQuestionIndex

function updateChangeQuestionList(){
    SelectChangeQuestonBox.innerHTML= ""
    groups.forEach(group=>{
        group.questions.forEach((question,index)=>{
            const option = document.createElement("option")
            option.textContent= question.question
            option.value = group.id +"|"+index
            SelectChangeQuestonBox.appendChild(option)
        })
    })
}

function updateChangeGroupList(){
    ChangeGroupBox.innerHTML=""
    groups.forEach((group)=>{
        const option = document.createElement("option")
        option.textContent = group.name
        option.value = group.id
        ChangeGroupBox.appendChild(option)
    })
}
function updateQuestionList(){
    DestroyQuestionBox.innerHTML = ""
    groups.forEach((group)=>{
        group.questions.forEach((question,index)=>{
        const option = document.createElement("option")
        option.textContent = question.question
        option.value = group.id + "|" + index
        DestroyQuestionBox.appendChild(option)
        })
    })
}

ChangeImageBox.insertAdjacentElement(
    "beforebegin",
    ChangeImagePreview
)

SelectChangeQuestionButton.addEventListener("click",()=>{
    ChangeQuestionScreen.style.display = "block"
    KeepChangeGroupButton.style.display = "block"
    const SelectedQuestionInfo = SelectChangeQuestonBox.value.split("|")
    const SelectedGroup = groups.find((group)=>{
    return group.id === SelectedQuestionInfo[0]
    })
    const SelectedQuestion = SelectedGroup.questions[SelectedQuestionInfo[1]]
    if(SelectedQuestion.image){
    ChangeImagePreview.src = SelectedQuestion.image
    ChangeImagePreview.style.display = "block"
    }else{
    ChangeImagePreview.style.display = "none"
    }
    EditingQuestion = SelectedQuestion
    EditingGroup = SelectedGroup
    EditingQuestionIndex = SelectedQuestionInfo[1]

      

    //入力欄への反映
    ChangeQuestionBox.value = SelectedQuestion.question
    ChangeAnswerBox.value = SelectedQuestion.answer
    ChangeGroupBox.value = SelectedGroup.id

    ChangeImageBox.value = ""
})

KeepChangeGroupButton.addEventListener("click",()=>{
    console.log("保存ボタンが押された！")
    EditingQuestion.question = ChangeQuestionBox.value
    EditingQuestion.answer = ChangeAnswerBox.value
    if(EditingGroup.id !== ChangeGroupBox.value){
        EditingGroup.questions.splice(EditingQuestionIndex,1)
        const NewGroup = groups.find(group=>{
            return group.id === ChangeGroupBox.value
        })

        NewGroup.questions.push(EditingQuestion)
    }
    
    const SaveChange = ()=>{
        SaveGroups()
        alert("変更を保存しました")
        ChangeQuestionScreen.style.display = "none"
        KeepChangeGroupButton.style.display ="none"

        updateShareText()
        updateChangeQuestionList()
        updateQuestionList()
    }

    const File = ChangeImageBox.files[0]
    if(File){
        const Reader = new FileReader()
        Reader.onload = ()=>{
            EditingQuestion.image = Reader.result
            SaveChange()
        }
        Reader.onerror = ()=>{
            alert("画像の読み込みに失敗しました")
        }
        Reader.readAsDataURL(File)
    }else{
        SaveChange()
    }
    /*
    if(ChangeImageBox.files[0]){
        const Reader = new FileReader()
        Reader.onload = () => {
            EditingQuestion.image = Reader.result
            SaveGroups()
        alert("変更を保存しました")
        ChangeQuestionScreen.style.display = "none"
        KeepChangeGroupButton.style.display ="none"
        }
    }else{
        SaveGroups()
        alert("変更を保存しました")
        ChangeQuestionScreen.style.display = "none"
        KeepChangeGroupButton.style.display ="none"
    }
    Reader.readAsDataURL(ChangeImageBox.files[0])
    SaveGroups()
    updateShareText()*/
})
DestroyQuestionButton.addEventListener("click",()=>{
    if(confirm("本当に削除しますか？")){
    const SelectedQuestionInfo = DestroyQuestionBox.value.split("|")
    const SelectedGroup = groups.find((group)=>{
        return group.id === SelectedQuestionInfo[0]
    })
    SelectedGroup.questions.splice(SelectedQuestionInfo[1], 1)
    SaveGroups()
    updateQuestionList()
    updateChangeQuestionList()
    }
})

//=====================================================================
//ここからはセット新規作成など
//=====================================================================
const NewGroupNameBox = document.getElementById("new-group-name")
const DecisionNewGroupName = document.getElementById("decision-new-group-name")

function updateGroupList(){

    GroupList.innerHTML = ""

    groups.forEach(group=>{
    const NewButton = document.createElement("button");
    NewButton.innerText = group.name
    NewButton.id=group.id;
    GroupList.appendChild(NewButton)

    NewButton.addEventListener("click",()=>{
    currentQuestions = group.questions;
    GroupSelect.style.display = "none";
    AllOrImportantSelect.style.display = "block";
    updateCheckedButton();
    })
    })
}

NewGroupNameBox.addEventListener("input",()=>{
if(NewGroupNameBox.value === ""){
    DecisionNewGroupName.disabled =true
}else{
    DecisionNewGroupName.disabled=false
}
})

DecisionNewGroupName.addEventListener("click",()=>{
    let NewGroupName = NewGroupNameBox.value
    console.log(NewGroupName)
    NewGroupNameBox.value =""
    DecisionNewGroupName.disabled = true
    if(NewGroupName === ""){
        DecisionNewGroupName.disabled = true
        return
    }  
    const NewGroupId = "group-"+String(groups.length).padStart(2,"0")//String(a).padStart(b,"c")は、aの数字をb桁にするために最初にcを入れるってこと。

    groups.push({
        name:NewGroupName,
        id:NewGroupId,
        questions:[]
    })

    SaveGroups()
    updateGroupList();
    updateGroupDestroyList()
    updateNewQuestionList()
    updateDecisionButton()
    updateChangeGroupList()
    updateChangeQuestionList()

})
//=====================================================================
//ここからはセット削除
//=====================================================================
const GroupDestroyList = document.getElementById("group-destroy-list")
const GroupDestroyButton = document.getElementById("group-destroy-button")

function updateGroupDestroyList(){
    GroupDestroyList.innerHTML = ""
    groups.forEach((group)=>{
        const option = document.createElement("option")
        option.textContent= group.name
        option.value = group.id
        GroupDestroyList.appendChild(option)
    })
}

GroupDestroyButton.addEventListener("click",()=>{
    if(confirm("本当に削除しますか？")){
    console.log(GroupDestroyList.value)
    groups = groups.filter((group)=>{
            return group.id !== GroupDestroyList.value
            })
    
    SaveGroups()
    updateGroupList()
    updateGroupDestroyList()
    updateNewQuestionList()
    updateDecisionButton()
    }
})

//=====================================================================
//ランダム機能
//=====================================================================
function StartAnki(question,random){
    AllOrImportantSelect.style.display = "none";
    currentQuestions = [...question]
    if(random === true){
        currentQuestions.sort(()=> Math.random()-0.5)
    }
    
    ankistart();
    console.log(currentQuestions);
    console.log(currentQuestions.length);
}
function updateShareGroup(){
    ShareGroup.innerHTML = ""
    groups.forEach(group=>{
        const NewOption = document.createElement("option")
        NewOption.innerText = group.name
        NewOption.value = group.id
        ShareGroup.appendChild(NewOption)
    })
}

function createShareText(){
    const SelectedGroup = groups.find(group => group.id === ShareGroup.value)
    if(!SelectedGroup){
        return""
    }
    let ShareText = ""
    SelectedGroup.questions.forEach((question,index)=>{
        ShareText += question.question
        ShareText += "\n---\n"
       ShareText += question.answer

       if(index !== SelectedGroup.questions.length -1){
        ShareText += "\n+++\n"
       }
       
    })
    return ShareText
}
function updateShareText(){
    ShareQuestion.value = createShareText()
}
updateShareGroup()
ShareQuestion.value = createShareText()

/*function updateGroupList(){

    GroupList.innerHTML = ""

    groups.forEach(group=>{
    const NewButton = document.createElement("button");
    NewButton.innerText = group.name
    NewButton.id=group.id;
    GroupList.appendChild(NewButton)

    NewButton.addEventListener("click",()=>{
    currentQuestions = group.questions;
    GroupSelect.style.display = "none";
    AllOrImportantSelect.style.display = "block";
    updateCheckedButton();
    })
    })
}*/

//=====================================================================
//バックアップ
//=====================================================================

//=====================================================================
//行動
//=====================================================================

//最初

function SeeFirst(){
    Anki.style.display = "block";
Explain.style.display = "none";
CreateDestroy.style.display = "none";


GroupSelect.style.display = "block";

ChangeQuestionScreen.style.display ="none"
KeepChangeGroupButton.style.display= "none"
FinishScreen.style.display = "none"

updateGroupList();
updateGroupDestroyList()
updateNewQuestionList()
updateDecisionButton()
updateChangeGroupList()
updateChangeQuestionList()
updateQuestionList()
}


SeeFirst()

SelectAll.addEventListener("click",()=>{
    StartAnki(currentQuestions,false)
})

SelectChecked.addEventListener("click",()=>{
    StartAnki(checkedQuestions,false)
})

SelectAllRandom.addEventListener("click",()=>{
    StartAnki(currentQuestions,true)
})

SelectCheckedRandom.addEventListener("click",()=>{
    StartAnki(checkedQuestions,true)
})

/*SelectAll.addEventListener("click",()=>{
    AllOrImportantSelect.style.display = "none";
    ankistart();
})

SelectChecked.addEventListener("click",()=>{
    AllOrImportantSelect.style.display = "none";
    currentQuestions = checkedQuestions;
    ankistart();
})*/


//カードクリックされた時
PrevQuestion.addEventListener("click",()=>{
    if(CardNumber > 0){
        CardNumber -= 1
        showcard();
    }
});

NextQuestion.addEventListener("click",()=>{
    CardNumber += 1
    
    showcard();    
});

SeeAnswer.addEventListener("click",()=>{
    if(AnswerBox.style.display==="none"){
        AnswerBox.style.display="block";
        Answer.textContent=currentQuestions[CardNumber].answer;
        SeeAnswer.textContent="隠"
    }else{
        AnswerBox.style.display="none";
        Answer.textContent="";
        SeeAnswer.textContent="答"
    }
})

//チェックされた時
CheckCard.addEventListener("change",()=>{
    currentQuestions[CardNumber].checked = CheckCard.checked;

    SaveGroups()
    updateCheckedButton();
})

ShareGroup.addEventListener("change",()=>{
    ShareQuestion.value = createShareText()
})

//メニューのクリックイベント
AnkiButton.addEventListener("click",()=>{
    Anki.style.display = "block";
    Explain.style.display = "none";
    CreateDestroy.style.display = "none";
})

ExplainButton.addEventListener("click",()=>{
    Anki.style.display = "none";
    Explain.style.display = "block";
    CreateDestroy.style.display = "none";
})

CreateDestroyButton.addEventListener("click",()=>{
    Anki.style.display = "none";
    Explain.style.display = "none";
    CreateDestroy.style.display = "block";
})

ShareCopyButton.addEventListener("click",()=>{
    navigator.clipboard.writeText(ShareQuestion.value)
})

console.log(ShareQuestion.value.split("\n+++\n"))

Hanei.addEventListener("click",()=>{
    const ChoiceGroup = groups.find(group=>group.id === ShareGroup.value)
    const QuestionList = ShareQuestion.value.split("\n+++\n")

    const NewQuestions = QuestionList
        .filter(item => item !== "")
        .map(item=>{
        const Parts = item.split("\n---\n")
        return {
            question:Parts[0],
            answer:Parts[1],
            checked:false
        }
    })
    ChoiceGroup.questions = NewQuestions
    SaveGroups()

    updateGroupList()
    updateQuestionList()
    updateChangeQuestionList()
})

BackupButton.addEventListener("click",()=>{
    const Data = new Blob([JSON.stringify(groups)],{
        type:"application/json"
    })
    const URLData = URL.createObjectURL(Data)
    const Link = document.createElement("a")
    Link.href = URLData
    Link.download = "anki-backup.json"
    Link.click()

    URL.revokeObjectURL(URLData)
})

RestoreButton.addEventListener("click",()=>{

    console.log("復元ボタンが押された！")

    console.log("RestoreFile:",RestoreFile)
    console.log("選択ファイル:",RestoreFile.files[0])


    const File = RestoreFile.files[0]

    if(!File){
        alert("ファイルを選択してください")
        return
    }

    const Reader = new FileReader()

    Reader.onload = ()=>{
        console.log("読み込み完了！")
        console.log("ファイルの中身:",Reader.result)
        try{
            const RestoredGroups = JSON.parse(Reader.result)

            console.log("② JSON変換完了",RestoredGroups)

            if(!Array.isArray(RestoredGroups)){
                throw new Error("データ形式が正しくありません")
            }
            groups.splice(0,groups.length,...RestoredGroups)

            console.log("③ groups更新完了",groups)

            SaveGroups()

            console.log("④ 保存完了")

            SeeFirst()
            updateShareGroup()
            if(groups.length > 0){
                ShareGroup.value = groups[0].id
            }
            updateShareText()
            console.log("⑤ 画面更新完了")
            alert("復元しました")
        }catch(error){
            alert("復元に失敗しました。正しいバックアップファイルか確認してください")
            console.error(error)
        }
    }
    Reader.onerror = ()=>{
        console.log("読み込みエラー！",Reader.error)
    }

    Reader.onloadend = ()=>{
        console.log("読み込み処理終了")
    }

    console.log("読み込み開始！")

    Reader.readAsText(File)

    console.log("readAsText実行後！")
    

})

ChangeImageBox.addEventListener("change",()=>{
    const File = ChangeImageBox.files[0]

    if(!File){
        return
    }

    const Reader = new FileReader()

    Reader.onload = ()=>{
        ChangeImagePreview.src = Reader.result
        ChangeImagePreview.style.display = "block"
    }
    Reader.readAsDataURL(File)
})
//最後戻る
const BackHome = dg("back-home")
BackHome.addEventListener("click",()=>{
    SeeFirst()
})