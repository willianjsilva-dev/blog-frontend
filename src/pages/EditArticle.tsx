import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { supabase } from '../services/supabaseClient';
import './ArticleForm.css';

const EditArticle = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');       // URL atual salva no banco
  const [bannerFile, setBannerFile] = useState<File | null>(null); // novo arquivo (se trocar)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/articles/${id}`).then(res => {
      setTitle(res.data.title);
      setContent(res.data.content);
      setBannerUrl(res.data.banner || '');
    });
  }, [id]);

  const handleBanner = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerFile(file); // só guarda o arquivo
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let finalBannerUrl = bannerUrl; // mantém a URL atual por padrão

      if (bannerFile) {
        // usuário escolheu uma nova imagem — faz upload
        const fileName = `${Date.now()}-${bannerFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from('article-images')
          .upload(fileName, bannerFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from('article-images')
          .getPublicUrl(fileName);

        finalBannerUrl = data.publicUrl;
      }

      await api.put(`/articles/${id}`, { title, content, banner: finalBannerUrl });
      navigate(`/articles/${id}`);
    } catch {
      setError('Erro ao atualizar artigo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="article-form-page">
        <h1>Editar Artigo</h1>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Imagem Banner</label>
            {/* mostra preview da imagem atual se existir */}
            {bannerUrl && !bannerFile && (
              <img src={bannerUrl} alt="Banner atual" style={{ width: '200px', marginBottom: '8px', borderRadius: '8px' }} />
            )}
            <input type="file" accept="image/*" onChange={handleBanner} />
            <small style={{ color: '#888' }}>Deixe em branco para manter a imagem atual</small>
          </div>
          <div className="form-group">
            <label>Conteúdo</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} rows={12} required />
          </div>
          <div className="form-buttons">
            <button type="button" onClick={() => navigate(`/articles/${id}`)} className="btn-cancel">Cancelar</button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditArticle;