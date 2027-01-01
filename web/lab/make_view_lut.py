# Table of Blender's AgX view ("AgX", look "None", sRGB display) for lib/view-transform.js. Reads only the colour files of an installed Blender, does not start it.
# Usage: python3 make_view_lut.py <.../datafiles/colormanagement/luts/AgX_Base_sRGB.cube> agx_57.bin [size]      (needs numpy)
# Axes: log2 of linear FilmLight E-Gamut from LO to HI; values: display light to the power 1/2.4, 10 bit each, packed r | g << 10 | b << 20, r runs fastest.
import sys, numpy as np
LO, HI, CUBE_LO, CUBE_HI = -12.0, 5.0, -12.47393, 12.5260688117
def cube( path ):
    n, rows = 0, []
    for l in open( path ):
        if l.startswith( 'LUT_3D_SIZE' ): n = int( l.split()[ 1 ] )
        elif l[ 0 ] in '-0123456789.': rows.append( l.split() )
    return np.array( rows, np.float64 ).reshape( n, n, n, 3 )                      # [b][g][r]
def tetra( a, x ):                                                                # tetrahedral look-up like OpenColorIO
    n = a.shape[ 0 ]; x = np.clip( x, 0, 1 ) * ( n - 1 ); i = np.minimum( x.astype( int ), n - 2 ); f = x - i; o = np.argsort( -f, 1, kind='stable' ); s = np.take_along_axis( f, o, 1 )
    at = lambda d: a[ i[ :, 2 ] + d[ :, 2 ], i[ :, 1 ] + d[ :, 1 ], i[ :, 0 ] + d[ :, 0 ] ]; d = np.zeros_like( i ); r = ( 1 - s[ :, :1 ] ) * at( d )
    for k in range( 3 ): d[ np.arange( len( d ) ), o[ :, k ] ] = 1; r += ( s[ :, k:k + 1 ] - ( s[ :, k + 1:k + 2 ] if k < 2 else 0 ) ) * at( d )
    return r
if __name__ == '__main__':
    a = cube( sys.argv[ 1 ] ); n = int( sys.argv[ 3 ] ) if len( sys.argv ) > 3 else 57; g = np.linspace( LO, HI, n ); B, G, R = np.meshgrid( g, g, g, indexing='ij' )
    v = np.clip( tetra( a, ( np.stack( [ R, G, B ], -1 ).reshape( -1, 3 ) - CUBE_LO ) / ( CUBE_HI - CUBE_LO ) ), 0, 1 ); q = np.round( v * 1023 ).astype( np.uint32 )
    ( q[ :, 0 ] | q[ :, 1 ] << 10 | q[ :, 2 ] << 20 ).astype( '<u4' ).tofile( sys.argv[ 2 ] ); print( sys.argv[ 2 ], n, 'texels per side' )
