//efectoTablas
$(document).on('knack-view-render.view_4039 knack-view-render.view_4148', function() {
  $('#view_4039 tbody tr, #view_4148 tbody tr').each(function(index) {
    $(this)
      .css({
        opacity: 0,
        transform: 'translateY(15px)'
      })
      .delay(index * 50)
      .animate({
        opacity: 1
      }, 300);
    
    setTimeout(() => {

      $(this).css({
        transform: 'translateY(0)',
        transition: 'all 0.3s ease'
      });
    }, index * 50);
  });
});

//view_4147
function cargarView4147() {
  const view = $('#view_4147');
  //si todavía no existe, salir
  if (!view.length) return;
  // efecto formulario
  view
    .css({
      opacity: 0,
      transform: 'translateY(20px)'
    })
    .animate({
      opacity: 1
    }, 400);

  setTimeout(function() {

    view.css({
      transform: 'translateY(0)',
      transition: 'all .4s ease'
    });
  },50);
 
  // botónExaminar
  const input = view.find('#field_3158_upload');
  // evitaDuplicados
  if (!input.length || view.find('.custom-upload-btn').length) {
    return;
  }
  // ocultaInputOriginal
  input.hide();

  //creaBotónPersonalizado
  input.after(`
    <label for="field_3158_upload" class="custom-upload-btn">
        Examinar...
    </label>
  `);
  // detecta archivo seleccionado
  input.on('change', function() {
    const fileName = this.files && this.files.length
      ? this.files[0].name
      : 'Sin archivo seleccionado';
    view.find('.custom-file-name').text(fileName);
  });
}

//eventoNormalKnack
$(document).on('knack-view-render.view_4147', function() {
  cargarView4147();
});
//siElScriptCargoDespués
$(function(){
  cargarView4147();
});

