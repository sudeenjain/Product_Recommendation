import tensorflow as tf
from tensorflow.keras import layers, models

def build_ncf(n_users, n_items):
    u_in = layers.Input(shape=(1,))
    i_in = layers.Input(shape=(1,))
    
    u_emb = layers.Flatten()(layers.Embedding(n_users, 32)(u_in))
    i_emb = layers.Flatten()(layers.Embedding(n_items, 32)(i_in))
    
    concat = layers.Concatenate()([u_emb, i_emb])
    fc = layers.Dense(64, activation='relu')(concat)
    fc = layers.Dense(32, activation='relu')(fc)
    out = layers.Dense(1, activation='sigmoid')(fc)
    
    model = models.Model([u_in, i_in], out)
    model.compile(optimizer='adam', loss='binary_crossentropy')
    return model