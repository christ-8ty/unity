const profilePhotoButton =
    document.getElementById("profilePhotoButton");

const cameraButton =
    document.getElementById("cameraButton");

const profilePictureInput =
    document.getElementById("profilePictureInput");

const profileImage =
    document.getElementById("profileImage");

const profileInitial =
    document.getElementById("profileInitial");

const photoMenuOverlay =
    document.getElementById("photoMenuOverlay");

const selectPhoto =
    document.getElementById("selectPhoto");

const deletePhoto =
    document.getElementById("deletePhoto");

const cancelPhoto =
    document.getElementById("cancelPhoto");



/* =========================================
   OPEN PHOTO MENU
========================================= */

function openPhotoMenu() {

    photoMenuOverlay.classList.add("show");

}


/* =========================================
   CLOSE PHOTO MENU
========================================= */

function closePhotoMenu() {

    photoMenuOverlay.classList.remove("show");

}


/* =========================================
   PROFILE PHOTO CLICK
========================================= */

profilePhotoButton.addEventListener(
    "click",
    openPhotoMenu
);


/* =========================================
   CAMERA BUTTON
========================================= */

cameraButton.addEventListener(
    "click",
    openPhotoMenu
);


/* =========================================
   SELECT FROM ALBUM
========================================= */

selectPhoto.addEventListener(
    "click",
    function () {

        closePhotoMenu();

        profilePictureInput.click();

    }
);


/* =========================================
   IMAGE SELECTED
========================================= */

profilePictureInput.addEventListener(
    "change",
    function () {

        const file =
            profilePictureInput.files[0];


        if (!file) {
            return;
        }


        /* Make sure it is an image */

        if (!file.type.startsWith("image/")) {

            alert("Please select an image.");

            return;

        }


        /* Create temporary image URL */

        const imageURL =
            URL.createObjectURL(file);


        /* Show image */

        profileImage.src = imageURL;

        profileImage.style.display = "block";


        /* Hide default initial */

        profileInitial.style.display = "none";

    }
);


/* =========================================
   DELETE IMAGE
========================================= */

deletePhoto.addEventListener(
    "click",
    function () {

        profileImage.src = "";

        profileImage.style.display = "none";

        profileInitial.style.display = "flex";

        profilePictureInput.value = "";

        closePhotoMenu();

    }
);


/* =========================================
   CANCEL
========================================= */

cancelPhoto.addEventListener(
    "click",
    closePhotoMenu
);


/* =========================================
   CLOSE WHEN CLICKING OUTSIDE
========================================= */

photoMenuOverlay.addEventListener(
    "click",
    function (event) {

        if (
            event.target === photoMenuOverlay
        ) {

            closePhotoMenu();

        }

    }
);