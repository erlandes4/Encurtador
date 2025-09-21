$(window).on('load',function(){

    class Links{
        constructor(){
            this.Lwhatsapp();
            //this.Lmessenger();
            //this.Ltelegram();
            this.Lemail();
            //this.Lfacebook();
            this.Linsta();
            //this.Llinkedin();
        }
        
        Lwhatsapp(){
            var phone = "+5588981569966";
            var msg = "Olá!! Hoje decidi inovar e evoluir como empreendedor, pode me ajudar!?";

            var whatsapp = $('#whatsapp');
            whatsapp.click(function(){
                let msg_encode = encodeURI(msg);
                location.href = "https://api.whatsapp.com/send?phone="+phone+"&text="+msg_encode;
            })
        }

        // Lmessenger(){ //instagram
        //     var chat = "nalisson.gomes.94";

        //     var messenger = $('#messenger');
        //     messenger.click(function(){
        //         location.href = "https://m.me/"+chat;
        //     })
        // }

        // Ltelegram(){  //linkedin
        //     var userT_me = "NalissonGM";

        //     var telegram = $('#telegram');
        //     telegram.click(function(){
        //         location.href = "https://t.me/"+userT_me;
        //     })
        // }

        Lemail(){
            var userEmail = "cti.contab@gmail.com";
            var assuntoE = "Contato com consultor";
            var bodyE = "Olá!! Hoje decidi inovar e evoluir como empreendedor, pode me ajudar!?";

            let ass_encode = encodeURI(assuntoE);
            let body_encode = encodeURI(bodyE);
            var link = "mailto:"+userEmail+"?Subject="+ass_encode+"&Body="+body_encode;
            
            var email = $("#email");
            email.click(function(){
                location.href = link;
            })
        
        }

        // Lfacebook(){
        //     var userFace = "nalisson.gomes.94";

        //     var facebook = $("#facebook");
        //     facebook.click(function(){
        //         location.href = "https://www.facebook.com/"+userFace;
        //     })
        // }

        Linsta(){
            var userInsta = "cti.contabilidade";

            var insta = $("#instagram_a");
            insta.click(function(){
                location.href = "https://www.instagram.com/"+userInsta;
            })
        }

    //     Llinkedin(){
    //         var userLi = "nalisson-gomes-87a6991a7";

    //         var linkedin = $("#linkedin");
    //         linkedin.click(function(){
    //             location.href = "https://www.linkedin.com/in/"+userLi;
    //         })
    //     }
    }

    new Links();
})
