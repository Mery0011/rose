console.log("Products frontend javascript file");

$(function () {

    // ================= PRODUCT TYPE =================

    function handleProductCollection() {

        const selectedValue = $(".product-collection").val();

        // Coffee, Tea, Shake & Juice -> R / L
        if (
            selectedValue === "COFFEE" ||
            selectedValue === "TEA" ||
            selectedValue === "SHAKE_JUICE"
        ) {

            $("#product-size").show();

            // Dessert -> Piece
        } else if (selectedValue === "DESSERT") {

            $("#product-size").show();

            $(".product-size").html(`
                <option value="PIECE" selected>Piece</option>
            `);

            // Other -> no size
        } else {

            $("#product-size").hide();

            $(".product-size").html(`
                <option value="R">R</option>
                <option value="L">L</option>
            `);
        }
    }

    $(".product-collection").on(
        "change",
        handleProductCollection
    );

    // Run when page loads
    handleProductCollection();


    // ================= NEW PRODUCT =================

    $("#process-btn").on("click", () => {

        $(".dish-container").slideToggle(500);

        $("#process-btn").css("display", "none");

    });


    // ================= CANCEL =================

    $("#cancel-btn").on("click", () => {

        $(".dish-container").slideToggle(100);

        $("#process-btn").css("display", "flex");

    });


    // ================= PRODUCT STATUS =================

    $(".new-product-status").on("change", async function (e) {

        const id = e.target.id;

        const productStatus =
            $(`#${id}.new-product-status`).val();

        try {

            const response = await axios.post(
                `/admin/product/${id}`,
                {
                    productStatus: productStatus,
                }
            );

            console.log("response:", response);

            const result = response.data;

            if (result.data) {

                $(".new-product-status").blur();

            } else {

                alert("Product update failed!");

            }

        } catch (err) {

            console.log(err);

            alert("Product update failed!");

        }
    });

});


// ================= FORM VALIDATION =================

function validateForm() {

    const productName = $(".product-name").val();
    const productPrice = $(".product-price").val();
    const productLeftCount = $(".product-left-count").val();
    const productCollection = $(".product-collection").val();
    const productDesc = $(".product-desc").val();
    const productStatus = $(".product-status").val();

    if (
        productName === "" ||
        productPrice === "" ||
        productLeftCount === "" ||
        productCollection === "" ||
        productDesc === "" ||
        productStatus === ""
    ) {

        alert("Please insert all required inputs");

        return false;

    }

    return true;
}


// ================= IMAGE PREVIEW =================

function previewFileHandler(input, order) {

    const imgClassName = input.className;

    console.log("input:", input);

    const file = $(`.${imgClassName}`)
        .get(0)
        .files[0];

    if (!file) return;

    const fileType = file["type"];

    const validImageType = [
        "image/jpg",
        "image/jpeg",
        "image/png",
    ];

    if (!validImageType.includes(fileType)) {

        alert(
            "Please insert only jpeg, jpg and png!"
        );

        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        $(`#image-section-${order}`).attr(
            "src",
            reader.result
        );

    };

    reader.readAsDataURL(file);
}