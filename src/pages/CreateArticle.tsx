import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { supabase } from '../services/supabaseClient';
import './ArticleForm.css';

const CreateArticle = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleBanner = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerFile(file);
    setPreview(URL.createObjectURL(file));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let bannerUrl = '';

      if (bannerFile) {
        const fileName = `img-${Date.now()}.jpg`;

        console.log('📤 Upload para bucket: images');

        const { error: uploadError } = await supabase.storage
          .from('images')        // ← Nome novo e simples
          .upload(fileName, bannerFile, { upsert: true });

        if (uploadError) {
          console.error(uploadError);
          throw new Error('Falha no upload: ' + uploadError.message);
        }

        const { data } = supabase.storage
          .from('images')
          .getPublicUrl(fileName);

        bannerUrl = data.publicUrl;
        console.log('✅ URL:', bannerUrl);
      }

      await api.post('/articles', { title, content, banner: bannerUrl });

      alert('✅ Artigo criado com sucesso!');
      navigate('/articles');

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro ao criar artigo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="article-form-page">
        <h1>Criar Novo Artigo</h1>
        
        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Imagem Banner</label>
            <input type="file" accept="image/*" onChange={handleBanner} />
            {preview && <img src={preview} alt="preview" style={{ maxWidth: '300px', margin: '10px 0' }} />}
          </div>

          <div className="form-group">
            <label>Conteúdo</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} rows={12} required />
          </div>

          <div className="form-buttons">
            <button type="button" onClick={() => navigate('/dashboard')} className="btn-cancel">Cancelar</button>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Publicando...' : 'Publicar Artigo'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateArticle;