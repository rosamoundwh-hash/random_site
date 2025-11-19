const images = [
    "https://i.imgur.com/1FhIhlP.jpeg",
    "https://i.imgur.com/NiklCSG.jpeg",
    "https://i.imgur.com/P6zMIvZ.jpeg",
    "https://i.imgur.com/h951CR7.jpeg",
    "https://i.imgur.com/QLL9JN7.jpeg",
    "https://i.imgur.com/qtEsuh2.jpeg",
    "https://i.imgur.com/kDiJ4kC.jpeg",
    "https://i.imgur.com/HQNERNr.jpeg",
    "https://i.imgur.com/e3mv8KG.jpeg",
    "https://i.imgur.com/nmd04Xt.jpeg",
    "https://i.imgur.com/bo2k6zs.jpeg",
    "https://i.imgur.com/8dntDtn.jpeg",
    "https://i.imgur.com/CBt4ouC.jpeg",
    "https://i.imgur.com/jSfadDc.jpeg",
    "https://i.imgur.com/J3aAPQD.jpeg",
    "https://i.imgur.com/vPJqD0S.jpeg",
    "https://i.imgur.com/lr01JGU.jpeg",
    "https://i.imgur.com/6iR4VXR.jpeg",
    "https://i.imgur.com/4dEsoCq.jpeg",
    "https://i.imgur.com/x5AtSK9.jpeg",
    "https://i.imgur.com/SvFE6Am.jpeg",
    "https://i.imgur.com/EL4Oo6K.jpeg",
    "https://i.imgur.com/ukGikkM.jpeg",
    "https://i.imgur.com/ZkOV0YE.jpeg",
    "https://i.imgur.com/meTX13B.jpeg",
    "https://i.imgur.com/YYm5Es2.jpeg",
    "https://i.imgur.com/OKgUsrw.jpeg",
    "https://i.imgur.com/NvgHPo5.jpeg",
    "https://i.imgur.com/k8Sy25o.jpeg",
    "https://i.imgur.com/nhuxr7l.jpeg",
    "https://i.imgur.com/KvoLeQJ.jpeg",
    "https://i.imgur.com/WPDyHkk.jpeg",
    "https://i.imgur.com/BNYBPN8.jpeg",
    "https://i.imgur.com/YpGzOyh.jpeg",
    "https://i.imgur.com/rwScaUE.jpeg",
    "https://i.imgur.com/170ZBR3.jpeg",
    "https://i.imgur.com/OkAo4AV.jpeg",
    "https://i.imgur.com/SjhWek9.jpeg",
    "https://i.imgur.com/EjygLSO.jpeg",
    "https://i.imgur.com/R7f186L.jpeg",
    "https://i.imgur.com/9xnIJrq.jpeg",
    "https://i.imgur.com/4FakzNZ.jpeg",
    "https://i.imgur.com/2R9Kkid.jpeg",
    "https://i.imgur.com/6cyqqNf.jpeg",
    "https://i.imgur.com/7Wwu0MP.jpeg",
    "https://i.imgur.com/uHwPUCQ.jpeg",
    "https://i.imgur.com/axRJWAE.jpeg",
    "https://i.imgur.com/JPZk8zI.jpeg",
    "https://i.imgur.com/s7zdf2E.jpeg",
    "https://i.imgur.com/YrrDjbM.jpeg"
];

function newImage() {
    const randomIndex = Math.floor(Math.random() * images.length);
    document.getElementById("randomImg").src = images[randomIndex];
}

document.getElementById("newImage").addEventListener("click", newImage);

newImage();
