async function saveNote() {

    const note =
    document.getElementById("noteInput").value;

    if(note===""){
        alert("Enter a note");
        return;
    }

    await fetch("/add_note",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            note:note
        })
    });

    document.getElementById("noteInput").value="";

    loadNotes();
}

async function loadNotes(){

    const response =
    await fetch("/get_notes");

    const notes =
    await response.json();

    let html="";

    notes.forEach(n=>{

        html += `
        <li>${n.note}</li>
        `;
    });

    document.getElementById("notesList").innerHTML =
    html;
}

loadNotes();