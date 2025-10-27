function inscrever(curso) {
    alert(`Inscrição para ${curso} solicitada! Preencha o formulário.`);
}

document.getElementById('form-inscricao').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const curso = document.getElementById('curso').value;
    alert(`Inscrição enviada! Nome: ${nome}, Email: ${email}, Curso: ${curso}`);
    // Aqui você pode integrar com um backend para salvar dados
});
