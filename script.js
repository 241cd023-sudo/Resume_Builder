function generateResume() {

    document.getElementById("r-name").innerText =
        document.getElementById("name").value;

    document.getElementById("r-role").innerText =
        document.getElementById("role").value;

    document.getElementById("r-email").innerText =
        document.getElementById("email").value;

    document.getElementById("r-phone").innerText =
        document.getElementById("phone").value;

    document.getElementById("r-about").innerText =
        document.getElementById("about").value;

    document.getElementById("r-skills").innerText =
        document.getElementById("skills").value;

    document.getElementById("r-education").innerText =
        document.getElementById("education").value;

    document.getElementById("r-project").innerText =
        document.getElementById("project").value;

    document.getElementById("r-experience").innerText =
        document.getElementById("experience").value;
}

function downloadPDF() {

    const element = document.getElementById("resume");

    const options = {
        margin: 0.5,
        filename: 'Resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(element).save();
}