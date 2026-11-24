$(function () {

  // Street

  let found = [];

  $(".hotspot").click(function () {

    let name = $(this).data("name");

    if (!found.includes(name)) {
      found.push(name);
    }

    $(this).addClass("seen");

    $("#story-text").text($(this).data("text"));

    $("#count").text(found.length + " / 4 objects explored");

    if (found.length >= 2) {
      $("#street-next").removeClass("hidden");
    }

  });


  // Choice

  $(".option").click(function () {

    $(".option").removeClass("selected");
    $(this).addClass("selected");

    $("#choice-text").text($(this).data("text"));
    $("#choice-next").removeClass("hidden");

  });


  // Cage

  let attempts = 0;

  $("#escape").click(function () {

    attempts++;

    if (attempts === 1) {
      $("#cage-text").text("I want to leave.");
    }

    if (attempts === 2) {
      $("#cage-text").text("Why can't I leave?");
    }

    if (attempts === 3) {
      $("#cage-text").text("My silence was never consent.");
      $("#escape").hide();
      $("#cage-next").removeClass("hidden");
    }

  });


  // Care

  $(".care-action").click(function () {
    $("#care-text").text($(this).data("text"));
  });


  // Share

  $("#share").click(function () {

    let link = new URL("index.html", location.href).href;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(link).then(function () {
        $("#share-text").text("Link copied!");
      }).catch(function () {
        prompt("Copy this link:", link);
      });
    } else {
      prompt("Copy this link:", link);
    }

  });

});