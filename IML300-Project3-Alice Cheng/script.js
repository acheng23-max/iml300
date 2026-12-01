$(function () {
  let found = [];
  let water = 0;
  
  $(".hotspot").click(function () {
    
    let id = $(this).data("id");
    
    $(".diary-page").addClass("hidden");
    
    $("#card-" + id).removeClass("hidden");
    document.getElementById("street-dialog").showModal();
    
    if (!found.includes(id)) {
      found.push(id);
    }
    
    $(this).addClass("seen");
    
    $("#count").text(
      found.length + " / 4 memories discovered"
    );
    if (found.length >= 2) {
      $("#street-next").removeClass("hidden");
    }
    if (found.length === 4) {
      $("#little-thought").removeClass("hidden");
    }
  });
  
  $("#close-dialog").click(function () {
    document.getElementById("street-dialog").close();
  });
  
  $("#box-save").click(function () {
    
    let name = $("#box-name").val().trim();
    
    if (name) {
      $("#box-answer").text(
        "Maybe tonight, " + name + " can feel like home."
      );
    }
  });
  
  $("#water-add").click(function () {
    
    if (water < 3) water++;
    $("#water-level").css(
      "height", (water / 3 * 100) + "%"
    );
    if (water === 1) {
      $("#water-answer").text("A little water. Thank you!");
    }
    if (water === 2) {
      $("#water-answer").text("Almost full...");
    }
    if (water === 3) {
      $("#water-answer").text(
        "Today, someone remembered me."
      );
      $("#water-add").text("The bowl is full");
      $("#water-add").prop("disabled", true);
    }
  });
  
  $("#bird-save").click(function () {
    let place = $("#bird-place").val().trim();
    if (place) {
      $("#bird-answer").text(
        "I wonder what " + place +
        " looks like. Maybe one day I could see it too."
      );
    }
  });
  
  $(".person-choice").click(function () {
    $(".person-choice").removeClass("selected");
    $(this).addClass("selected");
    $("#person-answer").text($(this).data("reply"));
  });

  let path = "";
  $(".path-button").click(function () {
    path = $(this).data("path");
    
    $(".path-button").removeClass("selected");
    $(this).addClass("selected");
    
    $("#reveal-controls").removeClass("hidden");
    $("#reveal-slider").val(0);
    
    $("#future-layer").css(
      "clip-path", "inset(0 100% 0 0)"
    );
    
    $("#hidden-message").css("opacity", 0);
    $("#choice-next").addClass("hidden");
    
    if (path === "food") {
      $("#reveal-text").text(
        "I found something to eat. Maybe today will be good."
      );
    } else {
      $("#reveal-text").text(
        "I found a quiet corner. Maybe I can finally rest."
      );
    }
  });
  
  $("#reveal-slider").on("input", function () {
    let value = Number($(this).val());
    $("#future-layer").css(
      "clip-path",
      "inset(0 " + (100 - value) + "% 0 0)"
    );
    
    if (path === "food") {
      if (value < 35) {
        $("#reveal-text").text(
          "The food smells good. I take another step."
        );
      } else if (value < 70) {
        $("#reveal-text").text(
          "Wait... I hear footsteps behind me."
        );
      } else {
        $("#reveal-text").text(
          "Someone was watching me."
        );
      }
      
      $("#hidden-message").text(
        "I didn't know someone was there."
      );
      
    } else {
      if (value < 35) {
        $("#reveal-text").text(
          "This place is quiet. I close my eyes."
        );
      } else if (value < 70) {
        $("#reveal-text").text(
          "Something is moving nearby."
        );
      } else {
        $("#reveal-text").text(
          "Someone found my hiding place."
        );
      }
      
      $("#hidden-message").text(
        "I thought I was safe here."
      );
    }
    
    if (value >= 70) {
      $("#hidden-message").css("opacity", 1);
    } else {
      $("#hidden-message").css("opacity", 0);
    }
    if (value >= 90) {
      $("#choice-next").removeClass("hidden");
    } else {
      $("#choice-next").addClass("hidden");
    }
  });

let attempts = 0;
$("#escape").click(function () {
  if (attempts >= 3) return;
  attempts++;
  $("#cage-art").addClass("stage-" + attempts);
  
  if (attempts === 1) {
    $("#cage-text").text(
      "The bars won't move. Something is hanging above me."
    );
  }
  if (attempts === 2) {
    $("#cage-text").text(
      "There is a strange bag beyond the bars."
    );
  }
  if (attempts === 3) {
    $("#cage-text").text(
      "The door won't open. What is that hanging there?"
    );
    $("#bag-prompt").text(
      "Click the hanging bag to look closer."
    );
    $("#escape").hide();
    $("#blood-bag").prop("disabled", false);
  }
});

$("#blood-bag").click(function () {
  if (attempts < 3) return;
  if ($("#cage-art").hasClass("truth-shown")) return;
  $("#cage-art").addClass("truth-shown");
  
  $("#cage-whisper").removeClass("hidden");
  $("#cage-text").text(
    "I was brought here so my blood could be taken and sold."
  );
  $("#bag-prompt").text("");
  
  $("#cage-context").removeClass("hidden");
  
  $("#cage-next").removeClass("hidden");
});
  
  $(".donation-tab").click(function () {
    let side = $(this).data("side");
    
    $(".donation-tab").removeClass("active");
    $(this).addClass("active");
    
    if (side === "patient") {
      $("#side-title").text(
        "The Cat Who Needs Blood"
      );
      
      $("#side-text").text(
        "A seriously ill cat may need a blood transfusion " +
        "to survive. For this cat, donated blood can mean " +
        "another chance at life."
      );
      
      $("#side-question").text(
        "But where does that blood come from?"
      );
    } else {
      $("#side-title").text(
        "The Cat Who Gives Blood"
      );
      
      $("#side-text").text(
        "Donor cats also have needs. Their health, safety, " +
        "and stress must be considered. Blood collection " +
        "requires careful veterinary supervision."
      );
      
      $("#side-question").text(
        "Who protects the cat that gives the blood?"
      );
    }
  });

  $(".plan-check").change(function () {
    let count = $(".plan-check:checked").length;
    $("#plan-count").text(
      count + " actions selected"
    );
    $("#plan-card").addClass("hidden");
  });
  
  $("#my-action").on("input", function () {
    $("#plan-card").addClass("hidden");
  });
  
  $("#make-plan").click(function () {
    let actions = [];
    
    $(".plan-check:checked").each(function () {
      actions.push($(this).val());
    });
    
    let myAction = $("#my-action").val().trim();
    if (actions.length === 0 && myAction === "") {
      $("#plan-status").text(
        "Choose an action or write your own idea first."
      );
      return;
    }
    let plan = "I want to care by:\n\n";
    actions.forEach(function (action, i) {
      plan += (i + 1) + ". " + action + "\n";
    });
    
    if (myAction !== "") {
      plan += "\nMy own idea:\n" + myAction;
    }
    
    $("#plan-output").text(plan);
    $("#plan-status").text("");
    $("#plan-card").removeClass("hidden");
    $("#plan-card")[0].scrollIntoView({
      behavior: "smooth"
    });
  });
  
  $("#copy-plan").click(function () {
    let text = "A Life Without a Choice\n\n" +
      $("#plan-output").text() +
      "\n\nCare should protect every life involved.";
    
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        $("#share-text").text("Your care plan was copied!");
      }).catch(function () {
        prompt("Copy your plan:", text);
      });
    } else {
      prompt("Copy your plan:", text);
    }
  });
  
  $("#share").click(function () {
    let link = new URL("index.html", location.href).href;
    
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(link).then(function () {
        $("#share-text").text("Story link copied!");
      }).catch(function () {
        prompt("Copy this link:", link);
      });
    } else {
      prompt("Copy this link:", link);
    }
  });
});