$(document).ready(function() {
    /* HOVER MENU WHEN USING IMAGE */
    var PATH, ALT;
    $("#MENU img").hover(function() {
        PATH = $(this).attr("src");
        //ALT = $(this).attr("alt");
        ALT = PATH.slice(14, -6);
        
        if( PATH.match(ALT) ) {
            $(this).attr({src: "PICSLICE/MENU/"+ALT+"02.png"});
        }
    }, function() {
        if( PATH.match(ALT) && !$(this).is(".active") ) {
            $(this).attr({src: "PICSLICE/MENU/"+ALT+"01.png"});
        }
        else {
            $(this).attr({src: "PICSLICE/MENU/"+ALT+"03.png"});
        }
    });
    
    
    /* LINK MENU DROPDOWN */
    $(".NavDrop").dblclick(function() {
        var URL = $(this).find("a").attr("href");
        location.assign(URL);
    });
    
    
    /* BACK TO TOP */
    $(document).scroll(function() {
		var yST = $(this).scrollTop();
        if(yST > 300) {
            $("#Arrow i").fadeIn(100);
        }
        else {
            $("#Arrow i").fadeOut(100);
        }
	})
	$("#Arrow").click(function() {
		var target = $(this).attr("href");
		$("html").animate({scrollTop: $(target).offset().top}, 1000);
	});
    
    
    /* CODE TOOLTIP */
    $(window).on("load resize", function() {
        var W = $(this).width();
        if(W >= 768) {
            $(".HEAD i").tooltip({placement: "bottom"}); 
        }
        else {
            $(".HEAD i").tooltip({placement: "right"});
        }
    });
    
    
    /* HOVER ABOUT US */
    $(".AUCompany, .AUStrategy").hover(function() {
        $(this).find(".AUF").css({transform:"rotateY(180deg)", zIndex:10});
        $(this).find(".AUB").css({transform:"rotateY(0deg)", zIndex:20});
    }, function() {
        $(this).find(".AUF").css({transform:"rotateY(0deg)", zIndex:10});
        $(this).find(".AUB").css({transform:"rotateY(-180deg)", zIndex:1});
    })
    
    function TYPING(elem, speed) {
        var txt = $(elem).text();
        $(elem).html("");
        
        var chaAU = 0;
        var tmAU = setInterval(function() {
            if(chaAU < txt.length) {
                $(elem).append(txt.charAt(chaAU));
                chaAU++;
            }
            else {
                clearInterval(tmAU);
            }
        }, speed);
    }
    
    TYPING(".AUVision h1", 200);
    TYPING(".AUMission h1", 200);
    
    
    /* TEXT LEARNING */
    $(window).on("load resize", function() {
        $(".LNRieng1 a").html("BOOTSTRAP");
        $(".LNRieng2 a").html("PHOTOSHOP");
        var wLN = $(this).width();
        if(wLN <= 480) {
            $(".LNRieng1 a").html("B.S");
            $(".LNRieng2 a").html("P.S");
        }
    });
    
    
    /* ACTIVE HTML */
    $(".HLACC .card-header").click(function() {
        $(".HLACC .card-header").removeClass("BorderHVNActive");
        $(this).addClass("BorderHVNActive");
    });
    
    
    /* CLICK MODAL BOOTSTRAP */
    var VIDEO = ["BloomingButterfly.mp4", "Boke.mp4", "Businessman.mp4", "Countdown.mp4", "Ink.mp4", "Lights.mp4", "MergingButterflies.mp4", "Tree.mp4", "UnderWater.mp4", "World.mp4"];
    
    $(".BSS01, .BSS02, .BSS03, .BSS04, .BSS05").click(function() {
        //$("#myModal").modal({keyboard: true}); // Press Esc
        var ID = $(this).attr("id");
        
        $(".modal-title").html("SESSION 0"+ID);
        if(ID == 10) {
            $(".modal-title").html("SESSION "+ID);
        }
        $(".modal-body iframe").attr({src: "MEDIA/Bootstrap/"+VIDEO[ID-1]});
    });
    
    
    /* CLICK ACCORDION CONTACT */
    var fCT=1;
    $(".CTTab").hide();
    $(".btnCT1").click(function() {
        if(fCT == 1) {
            fCT=0;
            $(".CTTab").slideDown();
        }
        else {
            fCT=1;
            $(".CTTab").slideUp();
        }
    });
    
    
    /* GALLERY 3D */
    $(".mGA .img-fluid").click(function() {
		$(this).appendTo(".mGA .col-12");
        $(".mGA .col-12").css({marginBottom: "25%"});
        
		$(".mGA .img-fluid").each(function(iGA) {
			var sGA = (iGA+1) / 6;
			var tyGA = (iGA+1) * 20;
			$(this).css({zIndex: iGA+1, transform: "scale("+sGA+")translateY("+tyGA+"%)rotateX(-30deg)"});
		})
	});
    
    
    /* CODE CART */
    // For 1 Item
    /*var Num1 = 1;
    var Prs1 = 41.99, Prs2 = 21.99;
    $(".CAPrice:eq(0), .CATotal:eq(0)").append("$ " + Prs1);
    $(".CAPrice:eq(1), .CATotal:eq(1)").append("$ " + Prs2);
    
    $(".CAPlus:eq(0)").click(function() {
        Num1++;
        $(".CANum:eq(0)").html(Num1);
        $(".CATotal:eq(0)").html("$ " + (Num1*Prs1).toFixed(2));
    })
    $(".CAMinus:eq(0)").click(function() {
        if(Num1 > 1) {
            Num1--;
            $(".CANum:eq(0)").html(Num1);
            $(".CATotal:eq(0)").html("$ " + (Num1*Prs1).toFixed(2));
        }
    })
    
    $(".CARem:eq(0)").click(function() {
        $(this).parent().parent().css({transition: "all .5s", transform: "scale(0)"}).fadeOut();
        $(this).parent().siblings().html("<i class='fas fa-shopping-cart'></i> BUY");
    })
    
    $(".CABuy").click(function() {
        if($(this).html().match("BUY")) {
            $(this).html("<i class='far fa-check-square'></i> CHOSEN");
        }
        else {
            $(this).html("<i class='fas fa-shopping-cart'></i> BUY");
        }
    })
    
    $(".CAPay").click(function() {
        var Result = 0;
        if($(".CABuy").html().match("CHOSEN")) {
            Result = parseFloat($(".CATotal:eq(0)").html().substring(2));
        }
        $("#CAModal .CASum").html("TOTAL:&nbsp;&nbsp;&nbsp;&nbsp;$ " + Result.toFixed(2));
    });*/
    
    var Num = [1, 1];
    var Prs = [41.99, 21.99];
    for(var idx=0; idx<=1; idx++) {
        $(".CAPrice:eq("+idx+"), .CATotal:eq("+idx+")").append("$ " + Prs[idx]);
    }
    
    $(".CAPlus").each(function(iP) {
        $(this).click(function() {
            Num[iP]++;
            $(this).siblings(".CANum").html(Num[iP]);
            $(this).parent().siblings().find(".CATotal").html("$ " + (Num[iP]*Prs[iP]).toFixed(2));
        })
    })
    $(".CAMinus").each(function(iM) {
        $(this).click(function() {
            if(Num[iM] > 1) {
                Num[iM]--;
                $(this).siblings(".CANum").html(Num[iM]);
                $(this).parent().siblings().find(".CATotal").html("$ " + (Num[iM]*Prs[iM]).toFixed(2));
            }
        })
    })
    
    $(".CARem").click(function() {
        $(this).parent().parent().css({transition: "all .5s", transform: "scale(0)"}).fadeOut();
        $(this).parent().siblings().html("<i class='fas fa-shopping-cart'></i> BUY");
    })
    
    $(".CABuy").click(function() {
        if( $(this).html().match("BUY") ) {
            $(this).html("<i class='far fa-check-square'></i> CHOSEN");
        }
        else {
            $(this).html("<i class='fas fa-shopping-cart'></i> BUY");
        }
    })
    
    $(".CAPay").click(function() {
        var Result = 0;
        $(".CABuy").each(function() {
            if( $(this).html().match("CHOSEN") ) {
                Result += parseFloat($(this).parent().siblings().find(".CATotal").html().substring(2));
            }
        })
        $("#CAModal .CASum").html("TOTAL:&nbsp;&nbsp;&nbsp;&nbsp;$ " + Result.toFixed(2));
    });
    
    
    /* CLICK WIN - MAC */
    var Count=0;
    $(".WNIcon, .MCIcon").click(function() {
        Count++;
        $(".HEAD .Cart").html(Count);
    });
    
    
    /* GRID 3D */
    var numPic=96, CN="";
    for(var iG=1; iG<=numPic; iG++) {
        CN += "<img src=image/Grid/Slices/Grid"+iG+".png class=img-fluid>";
    }
    $("#GRID").append(CN);
    
    var dG=0, sG, ryG, tzG;
    $("#GRID img").click(function() {
        $("#GRID img").each(function() {
            dG = Math.random()*1000;
            $(this).delay(dG).animate({opacity: 0}, {step: function(n) {
                    sG = 1-n;
                    $(this).css({transform: "scale("+sG+")"});
                }, duration: 500
            })
        }).promise().done(function() {
            Storm();
        })
        
        function Storm() {
            $("#GRID img").each(function() {
                dG = Math.random()*1000;
                $(this).delay(dG).animate({opacity: 1}, {step: function(n) {
                        ryG = (1-n) * 360;
                        tzG = (1-n) * 1000;
                        $(this).css({transform: "rotateY("+ryG+"deg)translateZ("+tzG+"px)"});
                    }, duration: 3000, easing: "easeOutBack"
                })
            })
        }
    });
    
    
    /* CAROUSEL 3D */
    for(var iCD=0; iCD<6; iCD++) {
		$("#CaP").clone(true).appendTo(".Caro");
	}
    
    var wCD = $(window).width();
    $(".Caro #CaP").each(function(eCD) {
        var tzCD = 300;
        if(wCD <= 991) {
            tzCD = wCD/3;
        }
        $(".Caro #CaP:eq("+eCD+")").css({transform: "rotateY("+60*eCD+"deg)translateZ("+tzCD+"px)"});
        
        var smallCD = "<img src=image/Carousel3D/Small/C3D"+eCD+".png class=img-fluid>";
        $(this).append(smallCD);
        
        $(this).click(function() {
            var largeCD = "<img src=image/Carousel3D/Large/C3D"+eCD+".png class=img-fluid>";
            $(".CaCen").append(largeCD).css({zIndex:20});
        })
    })
    
    $(".CaCen").click(function() {
        $(this).css({zIndex:1}).empty();
    })
    
	var kCD=0;
	function AutoR() {
        kCD++;
        $(".Caro").css({transform: "rotateY("+kCD+"deg)"});
	}
	
	var tmCD = setInterval(function() {AutoR()}, 50);
	$(".Caro").hover(function() {
		clearInterval(tmCD);
	}, function() {
		tmCD = setInterval(function() {AutoR()}, 50);
	});
    
    
    /* CODE CIRCLE */
    var mXCC, numCC = 12;
    for(var iCC=0; iCC<numCC; iCC++) {
        $("#CCR").clone(true).appendTo(".mCC").addClass("NAME");
    }
    $("#CCR").remove();
    
    $(document).mousemove(function(e) {
        mXCC = e.pageX;
    })
    
    var angCC, xCC, yCC, sCC, dirCC=0;
    function CIRCLE() {
        if(mXCC > screen.width/2) {
            dirCC += 1.002;
        }
        else {
            dirCC -= 1.002;
        }
        angCC = dirCC * (Math.PI*2 / numCC);
        xCC = 40*Math.sin(angCC) + 45;
        yCC = 35*Math.cos(angCC) + 40;
        sCC = yCC/50;
        $("#CCR").appendTo(".mCC").css({left: xCC+"%", top: yCC+"%", transform: "scale("+sCC+")"});
    }

    var tmCC = setInterval(function() {CIRCLE()}, 1);
    $(".NAME").hover(function() {
        if( !$(this).is(".Selected") ) {
            clearInterval(tmCC);
        }
    }, function() {
        if( !$(this).is(".Selected") ) {
            tmCC = setInterval(function() {CIRCLE()}, 1);
        }
    })

    var tCC, lCC, SCALE, fCC=1;
    $(".NAME").click(function() {
        if(fCC == 1) {
            $(this).css({top:"45%", left:"45%", zIndex:99, transition:"all .5s", transform:"scale(5)", background:"#A93641"});
            $(this).addClass("Selected").siblings().hide();
            fCC = 0;

            tCC = $(this).css("top");
            lCC = $(this).css("left");
            SCALE = $(this).css("transform");
        }
        else {
            $(this).css({top:tCC, left:lCC, zIndex:1, transition:"all .2s", transform:SCALE, background:"none"});
            $(this).removeClass("Selected").siblings().show();
            fCC = 1;
        }
    });
    
    
    /* CODE DIAMOND */
    for(var iDM=1; iDM<=4; iDM++) {
		$(".DMR").clone(true).appendTo(".mDM");
	}
	
	var xDM=5, yDM=45, numDM=10;
	$(".DMR").each(function(eDM) {
		var allDM = $(".DMR:gt("+eDM+")");
		
		var R = Math.round(Math.random()*255);
        var G = Math.round(Math.random()*255);
        var B = Math.round(Math.random()*255);
        $(this).css({background: "rgb("+R+","+G+","+B+")"});
        
		eDM++;
		if(eDM<=4) {
			xDM += numDM;
			yDM += numDM;
		}
		else if(eDM>4 && eDM<=8) {
			xDM += numDM;
			yDM -= numDM;
		}
		else if(eDM>8 && eDM<=12) {
			xDM -= numDM;
			yDM -= numDM;
		}
		else if(eDM>12 && eDM<=16) {
			xDM -= numDM;
			yDM += numDM;
		}
		$(allDM).animate({left: xDM+"%", top: yDM+"%"}, 100);
	})
	
	var tDM, lDM, zDM, fDM=1, ME;
	$(".DMR").click(function() {
		ME = $(this);
		if(fDM == 1) {
			$(this).css({top:"45%", left:"45%", zIndex:99, transition:"all .5s", transform:"scale(5)"});
            $(this).siblings().animate({opacity:.2});
			fDM = 0;
			tDM = $(this).css("top");
			lDM = $(this).css("left");
            zDM = $(this).css("zIndex");
			$(".mDM").before("<div class=Mask></div>");
		}
		else {
			RESET();
		}
	})
	function RESET() {
		$(ME).css({top:tDM, left:lDM, zIndex:zDM, transition:"all .2s", transform:"scale(1)"});
        $(ME).siblings().animate({opacity:1});
		fDM = 1;
		$(".Mask").remove();
	}
    
	$(window).resize(function() {
		$(".DMR").hide();
		setTimeout("location.reload()", 100);
	})
	
	$(window).on("mousedown keydown", function(e) {
		if($(".Mask").is(e.target) || e.keyCode == 27) {
			RESET();
		}
	});
	
    
    
    
    
    //$(".CTAccH .card-body").css({width: "75vw"});
    
    /*var MB = $(".CTAccH .card-body").width() - $(".CTAccH .card-header").width();
    $(".CTAccH .card-header:first").addClass("CTActive").next().css({marginBottom: MB});
    
    $(window).on("resize", function() {
        MB = $(".CTAccH .card-body").width() - $(".CTAccH .card-header").width();
        $(".CTAccH .card-header.CTActive").next().css({marginBottom: MB});
    })
    
    $(".CTAccH .card-header").click(function() {
        $(".CTAccH .card-header").removeClass("CTActive");
        $(this).addClass("CTActive").next().css({marginBottom: MB});
    })*/
    
})