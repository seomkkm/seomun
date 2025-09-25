$(function () {
  let con01 = $("#con01").offset().top;
  let con02 = $("#con02").offset().top; // 글자 회전
  let con03 = $("#con03").offset().top; // 박스
  let con04 = $("#con04").offset().top;
  let con05 = $("#con05").offset().top;
  let con06 = $("#con06").offset().top;
  let con07 = $("#con07").offset().top;
  console.log(con01, con02, con03, con04, con05, con06, con07);

  $(window).on("scroll", function () {
    let scroll = $(this).scrollTop();

    if (scroll >= con02) {
      $("header").addClass("on");
    } else {
      $("header").removeClass("on");
    }

    if (scroll >= con01 && scroll < con02) {
      // 첫번째 페이지
      $("#navi li").removeClass("on");
      $("#navi li").eq(0).addClass("on");
      $("#con01 .main-text").css({
        animation: "fadeUp 1s ease forwards",
      });
    } else if (scroll >= con02 && scroll < con03) {
      // 두번째 페이지 (글자 회전)
      $("#navi li").removeClass("on");
      $("#navi li").eq(1).addClass("on");
      $("#con02").addClass("on");
    } else if (scroll >= con03 && scroll < con04) {
      // 세번째 페이지 (박스 애니메이션)
      $("#navi li").removeClass("on");
      $("#navi li").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else if (scroll >= con04 && scroll < con05) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(3).addClass("on");
    } else if (scroll >= con05 && scroll < con06) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(4).addClass("on");
    } else if (scroll >= con06 && scroll < con07) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(5).addClass("on");
    } else if (scroll >= con07) {
      $("#navi li").removeClass("on");
      $("#navi li").eq(6).addClass("on");
    }
  });

  $(function () {
    //con03 ul.project 안 li 각각 클릭 시 이동
    $("#con03 .project li")
      .eq(0)
      .click(function (e) {
        e.preventDefault();
        //a태그 기본 이벤트 막기
        $("html, body").animate({ scrollTop: $("#con04").offset().top }, 600);
      });
    $("#con03 .project li")
      .eq(1)
      .click(function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: $("#con05").offset().top }, 600);
      });
    $("#con03 .project li")
      .eq(2)
      .click(function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: $("#con06").offset().top }, 600);
      });
    $("#con03 .project li")
      .eq(3)
      .click(function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: $("#con07").offset().top }, 600);
      });
  });

  $("header li").on("click", function () {
    let i = $(this).index();
    navi(i);
  });

  $("#navi li").on("click", function () {
    let i = $(this).index();
    navi(i);
  });

  function navi(i) {
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    $("html, body").animate({ scrollTop: target });
  }
});
